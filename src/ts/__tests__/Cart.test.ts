import Cart from '../service/Cart';
import Book from '../domain/Book';
import MusicAlbum from '../domain/MusicAlbum';
import Movie from '../domain/Movie';

describe('Cart', () => {
  let cart: Cart;
  let book: Book;
  let album: MusicAlbum;
  let movie: Movie;

  beforeEach(() => {
    cart = new Cart();
    book = new Book(1, 'War and Peace', 'Tolstoy', 1000, 1200);
    album = new MusicAlbum(2, 'Meteora', 'Linkin Park', 800);
    movie = new Movie(3, 'Avengers', 2012, 'USA', 'Assemble!', ['action'], 143, 600);
  });

  test('new cart should be empty', () => {
    expect(cart.items.length).toBe(0);
  });

  test('should add items to cart', () => {
    cart.add(book);
    cart.add(album);
    expect(cart.items.length).toBe(2);
    expect(cart.items).toContainEqual(book);
    expect(cart.items).toContainEqual(album);
  });

  test('should calculate total without discount', () => {
    cart.add(book);
    cart.add(album);
    cart.add(movie);
    expect(cart.sumWithout()).toBe(1000 + 800 + 600); // 2400
  });

  test('should calculate total with discount', () => {
    cart.add(book);
    cart.add(album);
    const total = cart.sumWith(10); // 10% скидка
    expect(total).toBe((1000 + 800) * 0.9); // 1620
  });

  test('should remove item by id', () => {
    cart.add(book);
    cart.add(album);
    cart.removeById(1);
    expect(cart.items.length).toBe(1);
    expect(cart.items).not.toContainEqual(book);
    expect(cart.items).toContainEqual(album);
  });

  test('should not throw when removing non-existent id', () => {
    cart.add(book);
    expect(() => cart.removeById(999)).not.toThrow();
    expect(cart.items.length).toBe(1);
  });
});
