export const saveBookmark = (item) => {
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  bookmarks.push(item);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
};
