window.FluentStepsAuth = {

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

        window.location.href = "login.html";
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

        const session = await this.getSession();

        if (!session) {
            window.location.replace("login.html");
            return null;
        }

        return session;
    },

    async getProfile() {

        const user = await this.getUser();

        if (!user) return null;

        const { data, error } =
            await window.supabaseClient
                .from("profiles")
                .select("id, username, current_level")
                .eq("id", user.id)
                .single();

        if (error) throw error;

        return data;
    }
};
