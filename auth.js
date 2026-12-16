
/*
 * FluentSteps Authentication V2.1
 * Student, Teacher and Admin role support
 * Active teacher verification
 * Fail-closed authentication checks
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

        try {

            const profile = await this.getProfile();

            if (
                !profile ||
                !data.user ||
                profile.id !== data.user.id
            ) {
                throw new Error("Unable to verify account.");
            }

            await this.validateAccountAccess(profile);

            return data;

        } catch (error) {

            await this.clearLocalSession();

            throw error;
        }
    },

    async clearLocalSession() {

        try {

            const { error } =
                await window.supabaseClient.auth.signOut({
                    scope: "local"
                });

            if (error) {
                console.warn(
                    "Local session cleanup failed:",
                    error.message
                );
            }

        } catch (error) {

            console.warn("Local session cleanup failed.");
        }
    },

    async denySession() {

        await this.clearLocalSession();

        window.location.replace(
            this.getPageUrl("login.html")
        );

        return null;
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
                return await this.denySession();
            }

            const profile = await this.getProfile();

            if (!profile || profile.id !== user.id) {
                return await this.denySession();
            }

            await this.validateAccountAccess(profile);

            return session;

        } catch (error) {

            console.error(
                "Authentication check failed:",
                error.message
            );

            return await this.denySession();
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

    async isActiveTeacher() {

        const { data, error } =
            await window.supabaseClient.rpc(
                "is_active_teacher"
            );

        if (error) throw error;

        return data === true;
    },

    async validateAccountAccess(profile) {

        if (
            !profile ||
            !this.validRoles.includes(profile.role)
        ) {
            throw new Error("Invalid account profile.");
        }

        /*
         * Only teacher accounts require teacher-status
         * verification.
         *
         * Student and administrator accounts retain
         * their existing role-based access.
         */

        if (profile.role === "teacher") {

            const active = await this.isActiveTeacher();

            if (!active) {
                throw new Error(
                    "Teacher account is inactive."
                );
            }
        }

        return true;
    },

    async getRole() {

        const profile = await this.getProfile();

        if (!profile) return null;

        await this.validateAccountAccess(profile);

        return profile.role;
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

        let profile;

        try {

            profile = await this.getProfile();

            if (
                !profile ||
                profile.id !== session.user.id
            ) {
                return await this.denySession();
            }

            await this.validateAccountAccess(profile);

        } catch (error) {

            console.error(
                "Account access check failed:",
                error.message
            );

            return await this.denySession();
        }

        if (!roles.includes(profile.role)) {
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

        try {

            const profile = await this.getProfile();

            if (!profile) {
                return await this.denySession();
            }

            await this.validateAccountAccess(profile);

            window.location.replace(
                this.getPageUrl(
                    this.getDashboardPath(profile.role)
                )
            );

        } catch (error) {

            console.error(
                "Dashboard access check failed:",
                error.message
            );

            return await this.denySession();
        }
    }
};
