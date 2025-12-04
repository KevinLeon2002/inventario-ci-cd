import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  
  it('muestra el título de la aplicación', () => {
    render(<App />);
    expect(screen.getByText(/Sistema de Gestión de Productos/i)).toBeInTheDocument();
  });

  it('muestra el formulario de crear producto', () => {
    render(<App />);
    expect(screen.getByLabelText(/SKU/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Descripción/i)).toBeInTheDocument();
  });

  it('muestra error si el SKU está vacío', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/Nombre/i), {
      target: { value: 'Zapatos' },
    });

    fireEvent.click(screen.getByRole('button', { name: /crear producto/i }));

    expect(screen.getByText(/SKU es obligatorio/i)).toBeInTheDocument();
  });

  it('muestra error si el Nombre está vacío', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/SKU/i), {
      target: { value: '123' },
    });

    fireEvent.click(screen.getByRole('button', { name: /crear producto/i }));

    expect(screen.getByText(/Nombre es obligatorio/i)).toBeInTheDocument();
  });

  it('crea un producto correctamente', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/SKU/i), {
      target: { value: '001' },
    });

    fireEvent.change(screen.getByLabelText(/Nombre/i), {
      target: { value: 'Mouse Gamer' },
    });

    fireEvent.change(screen.getByLabelText(/Descripción/i), {
      target: { value: 'RGB y silencioso' },
    });

    fireEvent.click(screen.getByRole('button', { name: /crear producto/i }));

    expect(screen.getByText(/001/i)).toBeInTheDocument();
    expect(screen.getByText(/Mouse Gamer/i)).toBeInTheDocument();
  });

  it('limpia los campos después de crear un producto', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/SKU/i), { target: { value: '1000' } });
    fireEvent.change(screen.getByLabelText(/Nombre/i), { target: { value: 'Teclado' } });

    fireEvent.click(screen.getByRole('button', { name: /crear producto/i }));

    expect(screen.getByLabelText(/SKU/i).value).toBe('');
    expect(screen.getByLabelText(/Nombre/i).value).toBe('');
  });

});
