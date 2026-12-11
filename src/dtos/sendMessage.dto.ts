import { IsString, IsInt  } from "class-validator";

export class SendMessageDto{
    @IsInt()
    senderId: number;
    @IsString()
    content: string;
}