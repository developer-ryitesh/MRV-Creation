interface UserLoginDTO {
   email: string;
   password: string;
}

interface UserRegisterDTO {
   fullName: string;
   email: string;
   password: string;
}

interface ForgotPasswordDTO {
   email: string;
}
interface ResetPasswordDTO {
   email: string;
   password: string;
   otp: string;
}

type UpdateProfileDTO = {
   fullName: string;
};

export type { UserLoginDTO, UserRegisterDTO, ForgotPasswordDTO, ResetPasswordDTO, UpdateProfileDTO };
