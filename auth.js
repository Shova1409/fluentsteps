
/*
 * FluentSteps Authentication V2.0
 * Student, Teacher and Admin role support
 */

window.FluentStepsAuth = {

    validRoles: ["student", "teacher", "admin"],

    getBaseUrl() {

        const script = Array.from(document.scripts).find(
            item => item.src &&
            new URL(item.src).pathname.endsWith("/auth.js")
        );

        if (!script) {
            throw new Error("Authentication base URL not found.");
        }

        return new URL("./", script.src);
    },

    getPageUrl(path) {

        return new URL(path, this.getBaseUrl()).href;
    },

    async login(username, password) {

        const email =
            username.trim().toLowerCase() +
            "@students.fluentsteps.invalid";

        const { data, error } =
            await window.supabaseClient.auth.signInWithPassword({
                email,
                password
            });

        if (error) throw error;

        return data;
    },

    async logout() {

        const { error } =
            await window.supabaseClient.auth.signOut();

        if (error) throw error;

        window.location.replace(
            this.getPageUrl("login.html")
        );
    },

    async getSession() {

        const { data, error } =
            await window.supabaseClient.auth.getSession();

        if (error) throw error;

        return data.session;
    },

    async getUser() {

        const { data, error } =
            await window.supabaseClient.auth.getUser();

        if (error) throw error;

        return data.user;
    },

    async requireLogin() {

        try {

            const session = await this.getSession();

            if (!session) {
                window.location.replace(
                    this.getPageUrl("login.html")
                );
                return null;
            }

            const user = await this.getUser();

            if (!user || user.id !== session.user.id) {
                window.location.replace(
                    this.getPageUrl("login.html")
                );
                return null;
            }

            return session;

        } catch (error) {

            console.error("Authentication check failed:", error);

            window.location.replace(
                this.getPageUrl("login.html")
            );

            return null;
        }
    },

    async getProfile() {

        const user = await this.getUser();

        if (!user) return null;

        const { data, error } =
            await window.supabaseClient
                .from("profiles")
                .select("id, username, current_level, role")
                .eq("id", user.id)
                .single();

        if (error) throw error;

        if (!data || !this.validRoles.includes(data.role)) {
            throw new Error("Invalid account role.");
        }

        return data;
    },

    async getRole() {

        const profile = await this.getProfile();

        return profile ? profile.role : null;
    },

    async hasRole(allowedRoles) {

        const roles = Array.isArray(allowedRoles)
            ? allowedRoles
            : [allowedRoles];

        const role = await this.getRole();

        return role !== null && roles.includes(role);
    },

    async requireRole(allowedRoles) {

        const session = await this.requireLogin();

        if (!session) return null;

        const roles = Array.isArray(allowedRoles)
            ? allowedRoles
            : [allowedRoles];

        const profile = await this.getProfile();

        if (
            !profile ||
            profile.id !== session.user.id ||
            !roles.includes(profile.role)
        ) {
            throw new Error("Access denied.");
        }

        return profile;
    },

    getDashboardPath(role) {

        switch (role) {

            case "student":
                return "student/dashboard.html";

            case "teacher":
                return "teacher/dashboard.html";

            case "admin":
                return "admin/dashboard.html";

            default:
                throw new Error("Unknown account role.");
        }
    },

    async redirectToDashboard() {

        const profile = await this.getProfile();

        if (!profile) {
            window.location.replace(
                this.getPageUrl("login.html")
            );
            return;
        }

        window.location.replace(
            this.getPageUrl(
                this.getDashboardPath(profile.role)
            )
        );
    }
};
