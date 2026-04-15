//buat funsi untuk cek

import { ConflictException, HttpStatus } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

//conflict kategori
export const conflictKategori = async (
  prisma: PrismaService['kategori'],
  message: string,
  nama: string,
  id?: number,
) => {
  const nama_filter = nama.replace(/\s/g, '').toLowerCase().trim();

  //cek apakah nama kategori sudah ada
  const exist = await prisma.findFirst({
    where: {
      //ternary operator
      // NOT: id ? { id: id } : undefined,
      nama_filter: nama_filter,
      //spreed operator
      ...(id ? { NOT: { id: id } } : undefined),
    },
  });

  //jika nama kategori sudah ada
  if (exist) {
    throw new ConflictException({
      success: false,
      message: message,
      metadata: {
        status: HttpStatus.CONFLICT,
      },
    });
  }
  return nama_filter;
};

//duplikasidata kategori
export const duplicateKategori = async (
  prisma: PrismaService['kategori'],
  id: number,
  message: string,
  nama: { nama: string },
) => {
  const nama_filter = nama.nama.replace(/\s/g, '').toLowerCase().trim();

  //cek apakah nama kategori sudah ada
  const exist = await prisma.findFirst({
    where: {
      NOT: { id: id },
      nama_filter: nama_filter,
    },
  });

  //jika nama kategori sudah ada
  if (exist) {
    throw new ConflictException({
      success: false,
      message: message,
      metadata: {
        status: HttpStatus.CONFLICT,
      },
    });
  }
  return nama_filter;
};
