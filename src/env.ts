import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_CLOUDINARY_CLOUD_NAME: { public: true, static: true },
	PUBLIC_WEB3FORMS_ACCESS_KEY: { public: true, static: true }
});
