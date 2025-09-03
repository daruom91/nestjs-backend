import { IsString, IsEmail, IsOptional, IsDateString } from 'class-validator';
import { Prisma } from '@prisma/client';

export class CreateClientDto implements Omit<Prisma.ClientCreateInput, 'id' | 'createdAt' | 'updatedAt'> {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsDateString()
  birthDate?: string | Date;

  @IsOptional()
  @IsString()
  address?: string;
}