export declare class DocsController {
    getApiDocs(): {
        openapi: string;
        info: {
            title: string;
            version: string;
            description: string;
        };
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: string;
                    scheme: string;
                    bearerFormat: string;
                };
            };
        };
        paths: {
            "/api/health/dog": {
                get: {
                    summary: string;
                };
            };
            "/api/auth/register": {
                post: {
                    summary: string;
                };
            };
            "/api/auth/login": {
                post: {
                    summary: string;
                };
            };
            "/api/auth/firebase": {
                post: {
                    summary: string;
                };
            };
            "/api/auth/me": {
                get: {
                    summary: string;
                    security: {
                        bearerAuth: any[];
                    }[];
                };
                patch: {
                    summary: string;
                    security: {
                        bearerAuth: any[];
                    }[];
                };
            };
            "/api/auth/password": {
                patch: {
                    summary: string;
                    security: {
                        bearerAuth: any[];
                    }[];
                };
            };
            "/api/events": {
                get: {
                    summary: string;
                };
            };
            "/api/events/{id}": {
                get: {
                    summary: string;
                };
            };
            "/api/orders": {
                post: {
                    summary: string;
                };
            };
            "/api/tickets": {
                get: {
                    summary: string;
                };
            };
            "/api/tickets/scan": {
                post: {
                    summary: string;
                };
            };
            "/api/admin/summary": {
                get: {
                    summary: string;
                    security: {
                        bearerAuth: any[];
                    }[];
                };
            };
        };
    };
}
