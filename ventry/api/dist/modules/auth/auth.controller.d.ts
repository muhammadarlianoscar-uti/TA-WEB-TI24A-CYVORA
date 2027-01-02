import { AuthService } from './auth.service.js';
import { SessionPayload } from '../../lib/session-token.js';
import { ChangePasswordDto, FirebaseLoginDto, LoginDto, RegisterDto, UpdateProfileDto } from './dto/auth.dto.js';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(body: RegisterDto): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: string;
        };
        token: string;
    }>;
    login(body: LoginDto): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: string;
        };
        token: string;
    }>;
    loginWithFirebase(body: FirebaseLoginDto): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: string;
        };
        token: string;
    }>;
    me(user: SessionPayload): Promise<{
        id: string;
        email: string;
        name: string;
        role: string;
        createdAt: Date;
    }>;
    updateProfile(user: SessionPayload, body: UpdateProfileDto): Promise<{
        id: string;
        email: string;
        name: string;
        role: string;
        updatedAt: Date;
    }>;
    changePassword(user: SessionPayload, body: ChangePasswordDto): Promise<{
        message: string;
    }>;
}
