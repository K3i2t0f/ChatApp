import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {
  unlikeMessage(messageId: number, userId: number) {
    return this.db.message.update({
      where: {id: messageId},
      data:{
        likedBy:{
          disconnect: {
            id:userId
          }
        }
      }
    })
  }

  likeMessage(messageId: number, userId: number) {
    return this.db.message.update({
      where: {id: messageId},
      data:{
        likedBy:{
          connect: {
            id:userId
          }
        }
      }
    })
  }
  constructor(private readonly db: PrismaService){}
  sendMessageToChannel(senderId: number, channelId: number, content: string) {
    return this.db.message.create({
      data:{
        senderId,
        channelId,
        content
      }
    })
  }

  getChannel(channelId: number){
    return this.db.channel.findUniqueOrThrow({
      where: {id: channelId},
      include: {
        messages: {
          include: {
            sender: true,
            likedBy: true,
          }
        }
      }
    })
  }

  getHello(): string {
    return 'Hello World!';
  }
}
