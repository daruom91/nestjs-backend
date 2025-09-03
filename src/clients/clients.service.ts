import { Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ClientsService {
  constructor(private readonly databaseService: DatabaseService) {}

  create(createClientDto: Prisma.ClientCreateInput) {
    return this.databaseService.client.create({
      data: createClientDto,
    });
  }

  findAll() {
    return this.databaseService.client.findMany();
  }

  findOne(id: number) {
    return this.databaseService.client.findUnique({
      where: { id },
    });
  }

  update(id: number, updateClientDto: Prisma.ClientUpdateInput) {
    return this.databaseService.client.update({
      where: {
        id,
      },
      data: updateClientDto,
    });
  }

  remove(id: number) {
    return this.databaseService.client.delete({
      where: {
        id,
      },
    });
  }
}
