export class Book {
  constructor({ name, year, author, summary, publisher, pageCount, readPage, reading }) {
    this.id = null; // Akan diisi oleh nanoid nanti
    this.name = name;
    this.year = year;
    this.author = author;
    this.summary = summary;
    this.publisher = publisher;
    this.pageCount = pageCount;
    this.readPage = readPage;
    this.finished = pageCount === readPage; // Skill otomatis: menentukan selesai dibaca
    this.reading = reading;
    this.insertedAt = new Date().toISOString();
    this.updatedAt = this.insertedAt;
  }

  // Method untuk update data (seperti mengupgrade skill buku)
  update(updatedData) {
    Object.assign(this, updatedData);
    this.finished = this.pageCount === this.readPage;
    this.updatedAt = new Date().toISOString();
  }
}
