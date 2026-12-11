import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../utils/auth.js';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Create admin user
  const adminPassword = await hashPassword('admin123');
  await prisma.user.upsert({
    where: { email: 'admin@library.com' },
    update: {},
    create: {
      email: 'admin@library.com',
      password: adminPassword,
      firstName: 'System',
      lastName: 'Administrator',
      role: 'ADMIN',
    },
  });

  // Create staff user
  const staffPassword = await hashPassword('staff123');
  await prisma.user.upsert({
    where: { email: 'librarian@library.com' },
    update: {},
    create: {
      email: 'librarian@library.com',
      password: staffPassword,
      firstName: 'Jane',
      lastName: 'Librarian',
      role: 'STAFF',
    },
  });

  // Create student user
  const studentPassword = await hashPassword('student123');
  await prisma.user.upsert({
    where: { email: 'student@example.com' },
    update: {},
    create: {
      email: 'student@example.com',
      password: studentPassword,
      firstName: 'John',
      lastName: 'Student',
      role: 'STUDENT',
      studentId: 'C25-0001',
    },
  });

  // Cover images from Open Library, built from each book's ISBN
  const cover = (isbn) =>
    `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;

  // [isbn, title, author, category, year, copies, description]
  const raw = [
    ['9780743273565', 'The Great Gatsby', 'F. Scott Fitzgerald', 'Classics', 1925, 3, 'A story of love and ambition in the Jazz Age'],
    ['9780451524935', '1984', 'George Orwell', 'Classics', 1949, 4, 'A chilling vision of a surveillance state'],
    ['9780061120084', 'To Kill a Mockingbird', 'Harper Lee', 'Classics', 1960, 3, 'Justice and childhood in the American South'],
    ['9780141439518', 'Pride and Prejudice', 'Jane Austen', 'Classics', 1813, 3, 'Love, class and misunderstanding'],
    ['9780141441146', 'Jane Eyre', 'Charlotte Brontë', 'Classics', 1847, 2, 'An orphan finds her voice and her place'],
    ['9780486282114', 'Frankenstein', 'Mary Shelley', 'Classics', 1818, 2, 'The original tale of science gone too far'],
    ['9780060850524', 'Brave New World', 'Aldous Huxley', 'Classics', 1932, 3, 'An engineered society built on comfort'],
    ['9780316769488', 'The Catcher in the Rye', 'J.D. Salinger', 'Classics', 1951, 2, 'A teenager wanders New York alone'],
    ['9780547928227', 'The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 1937, 4, 'Bilbo Baggins goes on an unexpected adventure'],
    ['9780590353427', "Harry Potter and the Sorcerer's Stone", 'J.K. Rowling', 'Fantasy', 1997, 5, 'A boy discovers he is a wizard'],
    ['9780441172719', 'Dune', 'Frank Herbert', 'Sci-Fi', 1965, 3, 'Power and survival on a desert planet'],
    ['9780812550702', "Ender's Game", 'Orson Scott Card', 'Sci-Fi', 1985, 3, 'A gifted child is trained to save humanity'],
    ['9780553293357', 'Foundation', 'Isaac Asimov', 'Sci-Fi', 1951, 2, 'A mathematician tries to save civilization'],
    ['9780553418026', 'The Martian', 'Andy Weir', 'Sci-Fi', 2011, 3, 'An astronaut stranded alone on Mars'],
    ['9780593135204', 'Project Hail Mary', 'Andy Weir', 'Sci-Fi', 2021, 3, 'A lone astronaut must save Earth'],
    ['9780062315007', 'The Alchemist', 'Paulo Coelho', 'Fiction', 1988, 4, 'A shepherd follows his dream across the desert'],
    ['9780156012195', 'The Little Prince', 'Antoine de Saint-Exupéry', 'Fiction', 1943, 3, 'A gentle story about life and friendship'],
    ['9781594631931', 'The Kite Runner', 'Khaled Hosseini', 'Fiction', 2003, 3, 'Friendship, guilt and redemption in Afghanistan'],
    ['9780735219090', 'Where the Crawdads Sing', 'Delia Owens', 'Fiction', 2018, 3, 'A girl raised alone in the marshes'],
    ['9781984822178', 'Normal People', 'Sally Rooney', 'Fiction', 2018, 2, 'Two people, years of almost-love'],
    ['9780525559474', 'The Midnight Library', 'Matt Haig', 'Fiction', 2020, 3, 'Between life and death, a library of possible lives'],
    ['9780375842207', 'The Book Thief', 'Markus Zusak', 'Fiction', 2005, 3, 'Books and hope in Nazi Germany'],
    ['9780307588371', 'Gone Girl', 'Gillian Flynn', 'Thriller', 2012, 3, 'A wife vanishes and everyone is a suspect'],
    ['9780307474278', 'The Da Vinci Code', 'Dan Brown', 'Thriller', 2003, 3, 'A murder in the Louvre unlocks a secret'],
    ['9780439023528', 'The Hunger Games', 'Suzanne Collins', 'Young Adult', 2008, 4, 'A girl fights to survive a deadly game'],
    ['9780375869020', 'Wonder', 'R.J. Palacio', 'Young Adult', 2012, 3, 'A boy with a different face starts school'],
    ['9780142410370', 'Matilda', 'Roald Dahl', 'Kids', 1988, 3, 'A brilliant girl with a secret power'],
    ['9780142410318', 'Charlie and the Chocolate Factory', 'Roald Dahl', 'Kids', 1964, 3, 'A golden ticket and a magical factory'],
    ['9780735211292', 'Atomic Habits', 'James Clear', 'Self-Help', 2018, 5, 'Tiny changes that build remarkable results'],
    ['9780812981605', 'The Power of Habit', 'Charles Duhigg', 'Self-Help', 2012, 3, 'Why we do what we do and how to change it'],
    ['9781612680194', 'Rich Dad Poor Dad', 'Robert Kiyosaki', 'Self-Help', 1997, 3, 'Lessons about money and mindset'],
    ['9780807014295', "Man's Search for Meaning", 'Viktor Frankl', 'Self-Help', 1946, 3, 'Finding purpose in the hardest times'],
    ['9780062316110', 'Sapiens', 'Yuval Noah Harari', 'History & Science', 2011, 4, 'A brief history of humankind'],
    ['9780374533557', 'Thinking, Fast and Slow', 'Daniel Kahneman', 'History & Science', 2011, 2, 'How our minds make decisions'],
    ['9780553380163', 'A Brief History of Time', 'Stephen Hawking', 'History & Science', 1988, 3, 'From the Big Bang to black holes'],
    ['9780399590504', 'Educated', 'Tara Westover', 'Biography', 2018, 3, 'A memoir about learning and escaping'],
    ['9781524763138', 'Becoming', 'Michelle Obama', 'Biography', 2018, 3, 'A memoir of her life and journey'],
    ['9780553296983', 'The Diary of a Young Girl', 'Anne Frank', 'Biography', 1947, 3, 'A young girl hiding during World War II'],
  ];

  const booksData = raw.map(
    ([isbn, title, author, category, publishedYear, copies, description]) => ({
      isbn,
      title,
      author,
      publisher: 'Various',
      publishedYear,
      category,
      description,
      totalCopies: copies,
      availableCopies: copies,
      imageUrl: cover(isbn),
    })
  );

  // Create books (existing books get their cover updated)
  for (const bookData of booksData) {
    await prisma.book.upsert({
      where: { isbn: bookData.isbn },
      update: { imageUrl: bookData.imageUrl },
      create: bookData,
    });
  }


  console.log('Database seeded successfully!');
  console.log('Sample credentials:');
  console.log('Admin: admin@library.com / admin123');
  console.log('Staff: librarian@library.com / staff123');
  console.log('Student: student@example.com / student123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });