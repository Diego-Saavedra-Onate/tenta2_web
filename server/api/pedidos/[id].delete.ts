import { requireRole } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  await requireRole(event, ['admin'])

  const id = Number(getRouterParam(event, 'id'))
  if (!id || Number.isNaN(id)) {
    throw createError({
      statusCode: 400,
      message: 'ID de pedido inválido'
    })
  }

  const pedido = await prisma.pedidos.findUnique({
    where: { id },
    select: { id: true }
  })

  if (!pedido) {
    throw createError({
      statusCode: 404,
      message: 'Pedido no encontrado'
    })
  }

  await prisma.pedidos.delete({
    where: { id }
  })

  return { ok: true, message: `Pedido #${id} eliminado correctamente` }
})