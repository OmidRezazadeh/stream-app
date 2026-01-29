import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { MessagePattern, Payload } from '@nestjs/microservices';

@WebSocketGateway({ cors: true })
export class VideoGateway {
  @WebSocketServer()
  server: Server;

  // This listens for video chunks coming from your Redis Microservice
  @MessagePattern('video_frame')
  handleVideoFrame(@Payload() data: any) {
    // We broadcast the chunk to all connected clients
    this.server.emit('stream_to_client', data);
  }
}