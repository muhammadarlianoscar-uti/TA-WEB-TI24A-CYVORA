export declare class RegisterDto {
    email: string;
    name: string;
    password: string;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class FirebaseLoginDto {
    idToken: string;
}
export declare class UpdateProfileDto {
    name: string;
}
export declare class ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
}
