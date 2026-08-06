import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { TasksGateway } from './tasks.gateway';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService, private gateway: TasksGateway) {}

  findAll(userId: string) {
    return this.prisma.task.findMany({ where: { userId } });
  }

  async findOne(userId: string, id: string) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) throw new NotFoundException('Task not found');
    if (task.userId !== userId) throw new ForbiddenException();
    return task;
  }

  async create(userId: string, dto: CreateTaskDto) {
    const task = await this.prisma.task.create({ data: { ...dto, userId } });
    this.gateway.emitTaskCreated(task);
    return task;
  }

  async update(userId: string, id: string, dto: UpdateTaskDto) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) throw new NotFoundException('Task not found');
    if (task.userId !== userId) throw new ForbiddenException();

    const updated = await this.prisma.task.update({ where: { id }, data: dto });
    if (dto.status) this.gateway.emitTaskUpdated(updated);
    return updated;
  }

  async remove(userId: string, id: string) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) throw new NotFoundException('Task not found');
    if (task.userId !== userId) throw new ForbiddenException();

    const deleted = await this.prisma.task.delete({ where: { id } });
    this.gateway.emitTaskDeleted(id);
    return deleted;
  }
}