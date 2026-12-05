import { describe, it, expect } from 'vitest';
import { validarProducto } from './productService';

/** Datos válidos de partida que cada prueba modifica. */
const base = {
  nombre: 'Agua',
  referencia: 'BEB-010',
  categoria: 'Bebidas',
  precio: '1200',
  cantidad: '5',
};

describe('validarProducto', () => {
  it('acepta datos válidos', () => {
    expect(validarProducto(base)).toEqual({});
  });

  it('exige nombre y referencia', () => {
    const errores = validarProducto({ ...base, nombre: '  ', referencia: '' });
    expect(errores.nombre).toBe('El nombre es obligatorio');
    expect(errores.referencia).toBe('La referencia es obligatoria');
  });

  it('rechaza referencias duplicadas, sin importar mayúsculas', () => {
    const existentes = [{ id: 1, referencia: 'beb-010' }];
    expect(validarProducto(base, existentes).referencia).toBe(
      'Ya existe un producto con esa referencia'
    );
  });

  it('permite conservar la propia referencia al editar', () => {
    const existentes = [{ id: 1, referencia: 'BEB-010' }];
    expect(validarProducto(base, existentes, 1)).toEqual({});
  });

  it('valida categoría, precio y cantidad', () => {
    const errores = validarProducto({ ...base, categoria: '', precio: '-5', cantidad: '2.5' });
    expect(errores.categoria).toBe('Seleccione una categoría');
    expect(errores.precio).toBe('El precio no puede ser negativo');
    expect(errores.cantidad).toBe('La cantidad debe ser un número entero');
  });

  it('acepta coma decimal en el precio y rechaza texto', () => {
    expect(validarProducto({ ...base, precio: '2800,50' })).toEqual({});
    expect(validarProducto({ ...base, precio: 'abc' }).precio).toBe(
      'El precio debe ser un número válido'
    );
  });
});
