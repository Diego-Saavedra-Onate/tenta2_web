-- DropForeignKey
ALTER TABLE `detalle_pedido` DROP FOREIGN KEY `detalle_pedido_producto_id_fkey`;

-- DropIndex
DROP INDEX `detalle_pedido_producto_id_fkey` ON `detalle_pedido`;

-- AlterTable
ALTER TABLE `detalle_pedido` MODIFY `producto_id` SMALLINT NULL;

-- AddForeignKey
ALTER TABLE `detalle_pedido` ADD CONSTRAINT `detalle_pedido_producto_id_fkey` FOREIGN KEY (`producto_id`) REFERENCES `Productos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
