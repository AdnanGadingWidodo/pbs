//buat funsi untuk cek

import { ConflictException, HttpStatus } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

//duplikasidata kategori
export const duplicateKategori = async (
  prisma: PrismaService['kategori'],
  id: number,
  message: string,
  dto: { nama: string },
) => {
  const nama_filter = dto.nama.replace(/\s/g, '').toLowerCase().trim();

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
};
