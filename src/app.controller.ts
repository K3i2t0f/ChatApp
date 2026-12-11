import { Controller, Get, Render, Post, Param, Body } from '@nestjs/common';
import { AppService } from './app.service.js';
import { SendMessageDto } from './dtos/sendMessage.dto.js';
import { LikeDto } from './dtos/like.dto.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }


  @Post('channels/:id/send')
  sendMessageToChanenel(
  @Param('id') channelId: string,
  @Body() body: SendMessageDto){
    return this.appService.sendMessageToChannel(
      body.senderId, Number(channelId), body.content)
  }

  @Post('/channels/:id/unlike')
  unlikeMessage(
    @Param('id') messageId: string,
    @Body() body: LikeDto
  ){
    return this.appService.unlikeMessage(
      Number(messageId),
      body.userId
    )
  }

  @Post('/message/:id/like')
  likeMessage(
    @Param('id') messageId: string,
    @Body() body: LikeDto
  ){
    return this.appService.likeMessage(
      Number(messageId),
      body.userId
    )
  }

   @Get('channels/:id')
   getChannel(
    @Param('id') channelId: string,
    ) {
      return this.appService.getChannel(
        Number(channelId)
      )
    }
   
}

