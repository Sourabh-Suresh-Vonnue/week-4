const monthNameFull = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const msPerDay = 1000 * 60 * 60 * 24;

/**
 *
 * @param {Date} date
 * @param {string} format
 */
function formatDate(date, format) {
  if (!(date instanceof Date)) {
    throw new Error("First argument should be a Date object");
  }

  let formattedDate = "";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear());

  switch (format) {
    case "DD/MM/YYYY":
      formattedDate = `${day}/${month}/${year}`;
      break;
    case "YYYY-MM-DD":
      formattedDate = `${year}-${month}-${day}`;
      break;
    case "Month DD, YYYY":
      formattedDate = `${monthNameFull[date.getMonth()]} ${day}, ${year}`;
      break;
    case "relative":
      const diff = new Date() - date;
      const diffInDays = Math.floor(diff / msPerDay);
      if (diffInDays === 0) {
        formattedDate = `Today`;
      } else if (diffInDays > 0) {
        formattedDate = `${diffInDays} days ago`;
      } else {
        formattedDate = `${-diffInDays} days after`;
      }
      break;
    default:
      throw new Error("Invalid format");
  }
  return formattedDate;
}

module.exports = { formatDate };
