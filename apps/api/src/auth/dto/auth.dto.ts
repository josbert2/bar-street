export class RegisterDto {
    email: string;
    password: string;
    barName: string;
    barSlug: string;
}

export class LoginDto {
    email: string;
    password: string;
}

export class AuthResponseDto {
    access_token: string;
    user: {
        id: string;
        email: string;
        role: string;
        barId: string;
    };
}
