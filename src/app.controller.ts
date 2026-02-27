// src/users/users.controller.ts

import {
  ApiBearerAuth,  // ← Tambahkan
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';

import { Controller, Get, UseGuards, Patch, Delete } from '@nestjs/common';
import { JwtAuthGuard } from './aunth/jwt-auth.guard';
import { UserEntity } from './users/entities/user.entity';

@Controller('users')
@ApiTags('users')
export class UsersController {
  // ...

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()  // ← Tambahkan ke setiap endpoint yang dilindungi
  @ApiOkResponse({ type: UserEntity, isArray: true })
  async findAll() { /* ... */ }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()  // ← Tambahkan
  @ApiOkResponse({ type: UserEntity })
  async findOne() { /* ... */ }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()  // ← Tambahkan
  @ApiCreatedResponse({ type: UserEntity })
  async update() { /* ... */ }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()  // ← Tambahkan
  @ApiOkResponse({ type: UserEntity })
  async remove() { /* ... */ }
}