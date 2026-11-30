-- Las categorías deben tener descripción e imagen.
UPDATE `categorias`
SET `imagen` = ''
WHERE `imagen` IS NULL;

ALTER TABLE `categorias`
    MODIFY COLUMN `descripcion` VARCHAR(200) NOT NULL,
    MODIFY COLUMN `imagen` VARCHAR(200) NOT NULL;
