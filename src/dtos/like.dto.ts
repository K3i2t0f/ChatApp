import {IsInt} from "class-validator";

export class LikeDto{
    @IsInt()
    userId: number
}

export class UnLikeDto{
    @IsInt()
    userId: number
}