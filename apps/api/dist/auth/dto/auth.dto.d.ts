export declare class RegisterDto {
    email: string;
    password: string;
    barName: string;
    barSlug: string;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class AuthResponseDto {
    access_token: string;
    user: {
        id: string;
        email: string;
        role: string;
        barId: string;
    };
}
