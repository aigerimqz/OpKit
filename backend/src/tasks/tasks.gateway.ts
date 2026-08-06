import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: true })
export class TasksGateway {
  @WebSocketServer()
  server: Server;

  emitTaskUpdated(task: { id: string; status: string }) {
    this.server.emit('taskUpdated', {
      id: task.id,
      status: task.status,
      timestamp: new Date().toISOString(),
    });
  }
}