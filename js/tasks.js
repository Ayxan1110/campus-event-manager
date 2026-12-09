/* =========================================================
   Campus Event Manager — JavaScript for the 30 tasks (Set A)
   Author: Aykhan Dadashov

   The script is loaded at the end of tasks.html, so every
   HTML element already exists when this code runs.
   ========================================================= */

/* ---------------------------------------------------------
   Helper functions used by many tasks
   --------------------------------------------------------- */

// Short way to get an element by its id
function $(id) {
  return document.getElementById(id);
}

// Show a successful result in an output area
function showResult(outputId, html) {
  const output = $(outputId);
  output.className = "result success";
  output.innerHTML = html;
}

// Show an error message in an output area
function showError(outputId, message) {
  const output = $(outputId);
  output.className = "result error";
  output.textContent = "⚠ " + message;
}

// Show neutral information (not an error, not a success)
function showInfo(outputId, html) {
  const output = $(outputId);
  output.className = "result info";
  output.innerHTML = html;
}

// Make user text safe before putting it inside innerHTML
// (stops someone typing <script> or HTML tags into an input)
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Format a number as euros, e.g. 12.5 -> "€12.50"
function euro(amount) {
  return "€" + amount.toFixed(2);
}

// Turn "25, 8, 15" into the array [25, 8, 15].
// Returns null if any part is not a valid number.
function parseNumberList(text) {
  const parts = text.split(",");
  const numbers = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i].trim();
    if (part === "" || isNaN(Number(part))) {
      return null;
    }
    numbers.push(Number(part));
  }
  return numbers;
}

// Convert an array of strings into an HTML list
function toHtmlList(items, ordered) {
  const tag = ordered ? "ol" : "ul";
  let html = "<" + tag + ">";
  items.forEach(function (item) {
    html += "<li>" + escapeHtml(item) + "</li>";
  });
  return html + "</" + tag + ">";
}

/* =========================================================
   STRING MANIPULATION (Tasks 1–6)
   ========================================================= */

// ----- Task 1: display an event title in reverse order -----
function reverseText(text) {
  // split("") -> array of characters, reverse() -> flip it, join("") -> back to a string
  return text.split("").reverse().join("");
}

$("t1-btn").addEventListener("click", function () {
  const title = $("t1-input").value.trim();

  if (title === "") {
    showError("t1-out", "Please enter an event title.");
    return;
  }

  showResult(
    "t1-out",
    "Original: <strong>" + escapeHtml(title) + "</strong><br>" +
    "Reversed: <strong>" + escapeHtml(reverseText(title)) + "</strong>"
  );
});

// ----- Task 2: first, middle and last characters -----
$("t2-btn").addEventListener("click", function () {
  const name = $("t2-input").value.trim();

  if (name === "") {
    showError("t2-out", "Please enter an event name.");
    return;
  }

  const first = name.charAt(0);
  const last = name.charAt(name.length - 1);
  const middleIndex = Math.floor(name.length / 2);
  let middle;

  if (name.length % 2 === 0) {
    // even length: there are two middle characters
    middle = name.charAt(middleIndex - 1) + name.charAt(middleIndex);
  } else {
    middle = name.charAt(middleIndex);
  }

  showResult(
    "t2-out",
    "Event name: <strong>" + escapeHtml(name) + "</strong> (" + name.length + " characters)<br>" +
    "First character: <strong>" + escapeHtml(first) + "</strong><br>" +
    "Middle character" + (name.length % 2 === 0 ? "s" : "") + ": <strong>" + escapeHtml(middle) + "</strong><br>" +
    "Last character: <strong>" + escapeHtml(last) + "</strong>"
  );
});

// ----- Task 3: longest word in an event description -----
function findLongestWord(text) {
  // split on any whitespace and remove punctuation like . , ! ?
  const words = text.split(/\s+/).map(function (word) {
    return word.replace(/[^\p{L}\p{N}'-]/gu, "");
  });

  let longest = "";
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}

$("t3-btn").addEventListener("click", function () {
  const description = $("t3-input").value.trim();

  if (description === "") {
    showError("t3-out", "Please enter an event description.");
    return;
  }

  const longest = findLongestWord(description);

  if (longest === "") {
    showError("t3-out", "The description does not contain any words.");
    return;
  }

  showResult(
    "t3-out",
    "Longest word: <strong>" + escapeHtml(longest) + "</strong> (" + longest.length + " letters)"
  );
});

// ----- Task 4: uppercase and lowercase with two buttons -----
function convertAnnouncement(toUpper) {
  const text = $("t4-input").value.trim();

  if (text === "") {
    showError("t4-out", "Please enter an event announcement.");
    return;
  }

  const converted = toUpper ? text.toUpperCase() : text.toLowerCase();
  const label = toUpper ? "Uppercase" : "Lowercase";
  showResult("t4-out", label + ": <strong>" + escapeHtml(converted) + "</strong>");
}

$("t4-upper").addEventListener("click", function () {
  convertAnnouncement(true);
});

$("t4-lower").addEventListener("click", function () {
  convertAnnouncement(false);
});

// ----- Task 5: search a keyword and display its starting position -----
$("t5-btn").addEventListener("click", function () {
  const text = $("t5-text").value;
  const keyword = $("t5-keyword").value.trim();

  if (text.trim() === "") {
    showError("t5-out", "Please enter an announcement to search in.");
    return;
  }
  if (keyword === "") {
    showError("t5-out", "Please enter a keyword to search for.");
    return;
  }

  // compare in lowercase so "campus" also finds "Campus"
  const position = text.toLowerCase().indexOf(keyword.toLowerCase());

  if (position === -1) {
    showInfo("t5-out", "The keyword <strong>\"" + escapeHtml(keyword) + "\"</strong> was not found (indexOf returned -1).");
    return;
  }

  // highlight the found keyword inside the announcement
  const before = text.substring(0, position);
  const found = text.substring(position, position + keyword.length);
  const after = text.substring(position + keyword.length);

  showResult(
    "t5-out",
    "Keyword <strong>\"" + escapeHtml(keyword) + "\"</strong> starts at index <strong>" + position +
    "</strong> (character number " + (position + 1) + ").<br>" +
    escapeHtml(before) + "<mark>" + escapeHtml(found) + "</mark>" + escapeHtml(after)
  );
});

// ----- Task 6: word count, character count and number of spaces -----
function analyseText(text) {
  const trimmed = text.trim();
  const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;
  const characters = text.length;
  const spaces = text.split(" ").length - 1;

  return {
    words: words,
    characters: characters,
    charactersWithoutSpaces: characters - spaces,
    spaces: spaces
  };
}

$("t6-btn").addEventListener("click", function () {
  const description = $("t6-input").value;

  if (description.trim() === "") {
    showError("t6-out", "Please enter an event description to analyse.");
    return;
  }

  const stats = analyseText(description);

  showResult(
    "t6-out",
    "Word count: <strong>" + stats.words + "</strong><br>" +
    "Character count: <strong>" + stats.characters + "</strong> (" + stats.charactersWithoutSpaces + " without spaces)<br>" +
    "Number of spaces: <strong>" + stats.spaces + "</strong>"
  );
});

/* =========================================================
   ARRAYS AND ARRAY METHODS (Tasks 7–14)
   ========================================================= */

// The main array of five university events (used by Tasks 7, 8, 10, 11)
const universityEvents = [
  "Freshers' Welcome Fair",
  "Tech Innovation Summit",
  "Spring Music Festival",
  "Career Networking Day",
  "Inter-Faculty Sports Cup"
];

// ----- Task 7: display the array as a list -----
$("t7-btn").addEventListener("click", function () {
  showResult(
    "t7-out",
    "The array contains <strong>" + universityEvents.length + "</strong> events:" +
    toHtmlList(universityEvents, true)
  );
});

// ----- Task 8: event at the second-last position -----
$("t8-btn").addEventListener("click", function () {
  // last index is length - 1, so second-last index is length - 2
  const index = universityEvents.length - 2;
  const secondLast = universityEvents[index];

  showResult(
    "t8-out",
    "Second-last event (index " + index + "): <strong>" + escapeHtml(secondLast) + "</strong>" +
    toHtmlList(universityEvents, true)
  );
});

// ----- Task 9: three event names through popup input -----
$("t9-btn").addEventListener("click", function () {
  const enteredEvents = [];

  for (let i = 1; i <= 3; i++) {
    const answer = prompt("Enter event name " + i + " of 3:");

    // prompt() returns null when the user presses Cancel
    if (answer === null) {
      showError("t9-out", "Input cancelled. Please enter all three event names.");
      return;
    }
    if (answer.trim() === "") {
      showError("t9-out", "Event name " + i + " was empty. Please try again and type a name.");
      return;
    }

    enteredEvents.push(answer.trim());
  }

  const finalEvent = enteredEvents[enteredEvents.length - 1];

  showResult(
    "t9-out",
    "You entered:" + toHtmlList(enteredEvents, true) +
    "Final event: <strong>" + escapeHtml(finalEvent) + "</strong>"
  );
});

// ----- Task 10: find the position of an event entered by the user -----

// fill the datalist with suggestions from the array
universityEvents.forEach(function (eventName) {
  const option = document.createElement("option");
  option.value = eventName;
  $("t10-suggestions").appendChild(option);
});

$("t10-btn").addEventListener("click", function () {
  const search = $("t10-input").value.trim();

  if (search === "") {
    showError("t10-out", "Please enter an event name to search for.");
    return;
  }

  // make a lowercase copy of the array so the search is not case-sensitive
  const lowerCaseEvents = universityEvents.map(function (name) {
    return name.toLowerCase();
  });
  const index = lowerCaseEvents.indexOf(search.toLowerCase());

  if (index === -1) {
    showError("t10-out", "\"" + search + "\" is not in the event list. Try one of the suggestions.");
    return;
  }

  showResult(
    "t10-out",
    "<strong>" + escapeHtml(universityEvents[index]) + "</strong> is at index <strong>" + index +
    "</strong> (position " + (index + 1) + " of " + universityEvents.length + ")."
  );
});

// ----- Task 11: map() adds a fixed €5 registration fee -----
const REGISTRATION_FEE = 5;
const eventPrices = [0, 15, 10, 0, 5]; // base prices, one per event in universityEvents

$("t11-btn").addEventListener("click", function () {
  // map() creates a NEW array; the original eventPrices is not changed
  const pricesWithFee = eventPrices.map(function (price) {
    return price + REGISTRATION_FEE;
  });

  let rows = "";
  for (let i = 0; i < universityEvents.length; i++) {
    rows +=
      "<tr><td>" + escapeHtml(universityEvents[i]) + "</td>" +
      "<td>" + euro(eventPrices[i]) + "</td>" +
      "<td><strong>" + euro(pricesWithFee[i]) + "</strong></td></tr>";
  }

  showResult(
    "t11-out",
    "Original array: [" + eventPrices.join(", ") + "] → new array: [" + pricesWithFee.join(", ") + "]" +
    "<div class='table-wrap'><table><thead><tr><th>Event</th><th>Base price</th><th>Price + €5</th></tr></thead>" +
    "<tbody>" + rows + "</tbody></table></div>"
  );
});

// ----- Task 12: sort registration fees from lowest to highest -----
$("t12-btn").addEventListener("click", function () {
  const fees = parseNumberList($("t12-input").value);

  if (fees === null) {
    showError("t12-out", "Please enter numbers only, separated by commas (e.g. 25, 8, 15).");
    return;
  }
  if (fees.some(function (fee) { return fee < 0; })) {
    showError("t12-out", "Registration fees cannot be negative.");
    return;
  }

  // copy with slice() so the original order is kept for display.
  // a compare function is needed: without it sort() compares as text, so 40 would come before 5
  const sorted = fees.slice().sort(function (a, b) {
    return a - b;
  });

  showResult(
    "t12-out",
    "Original: [" + fees.join(", ") + "]<br>" +
    "Sorted (lowest → highest): <strong>[" + sorted.join(", ") + "]</strong><br>" +
    "Cheapest: " + euro(sorted[0]) + " · Most expensive: " + euro(sorted[sorted.length - 1])
  );
});

// ----- Task 13: splice() removes a cancelled event -----
const task13Original = [
  "Freshers' Welcome Fair",
  "Tech Innovation Summit",
  "Spring Music Festival",
  "Career Networking Day",
  "Inter-Faculty Sports Cup"
];
let task13Events = task13Original.slice();

// rebuild the <select> options from the array
function renderTask13Select() {
  const select = $("t13-select");
  select.innerHTML = "";

  task13Events.forEach(function (eventName, index) {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = eventName;
    select.appendChild(option);
  });
}

$("t13-btn").addEventListener("click", function () {
  if (task13Events.length === 0) {
    showError("t13-out", "There are no events left to remove. Press \"Restore list\".");
    return;
  }

  const index = Number($("t13-select").value);
  // splice(start, deleteCount) removes items and returns them in an array
  const removed = task13Events.splice(index, 1);

  renderTask13Select();
  showResult(
    "t13-out",
    "Cancelled and removed: <strong>" + escapeHtml(removed[0]) + "</strong> (was at index " + index + ")<br>" +
    "Remaining events (" + task13Events.length + "):" + toHtmlList(task13Events, true)
  );
});

$("t13-reset").addEventListener("click", function () {
  task13Events = task13Original.slice();
  renderTask13Select();
  showInfo("t13-out", "List restored:" + toHtmlList(task13Events, true));
});

renderTask13Select();

// ----- Task 14: splice() inserts a new event at a position -----
const task14Original = [
  "Freshers' Welcome Fair",
  "Tech Innovation Summit",
  "Spring Music Festival",
  "Career Networking Day",
  "Inter-Faculty Sports Cup"
];
let task14Events = task14Original.slice();

$("t14-btn").addEventListener("click", function () {
  const name = $("t14-name").value.trim();
  const position = Number($("t14-position").value);
  const maxPosition = task14Events.length + 1;

  if (name === "") {
    showError("t14-out", "Please enter the name of the new event.");
    return;
  }
  if (!Number.isInteger(position) || position < 1 || position > maxPosition) {
    showError("t14-out", "Position must be a whole number between 1 and " + maxPosition + ".");
    return;
  }

  // splice(start, 0, item) deletes nothing and inserts the item at "start"
  task14Events.splice(position - 1, 0, name);

  showResult(
    "t14-out",
    "Inserted <strong>" + escapeHtml(name) + "</strong> at position " + position + " (index " + (position - 1) + ").<br>" +
    "Updated events (" + task14Events.length + "):" + toHtmlList(task14Events, true)
  );
});

$("t14-reset").addEventListener("click", function () {
  task14Events = task14Original.slice();
  showInfo("t14-out", "List restored:" + toHtmlList(task14Events, true));
});

/* =========================================================
   FUNCTIONS AND CALCULATIONS (Tasks 15–19)
   ========================================================= */

// ----- Task 15: fee calculator (+, -, *, /) -----
function calculate(a, b, operator) {
  switch (operator) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return a / b;
  }
}

// one listener on the button group handles all four buttons
$("t15-ops").addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  const operator = button.dataset.op;
  const aText = $("t15-a").value;
  const bText = $("t15-b").value;

  if (aText === "" || bText === "") {
    showError("t15-out", "Please enter both values.");
    return;
  }

  const a = Number(aText);
  const b = Number(bText);

  if (operator === "/" && b === 0) {
    showError("t15-out", "Cannot divide by zero. Enter a second value other than 0.");
    return;
  }

  const result = calculate(a, b, operator);
  const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };

  showResult(
    "t15-out",
    a + " " + symbols[operator] + " " + b + " = <span class='big-number'>" +
    Number(result.toFixed(2)) + "</span>"
  );
});

// ----- Task 16: total registration cost -----
function calculateTotalCost(feePerParticipant, participants) {
  return feePerParticipant * participants;
}

$("t16-btn").addEventListener("click", function () {
  const feeText = $("t16-fee").value;
  const countText = $("t16-count").value;
  const fee = Number(feeText);
  const count = Number(countText);

  if (feeText === "" || fee < 0) {
    showError("t16-out", "Fee per participant must be 0 or more.");
    return;
  }
  if (countText === "" || !Number.isInteger(count) || count < 1) {
    showError("t16-out", "Number of participants must be a whole number of at least 1.");
    return;
  }

  const total = calculateTotalCost(fee, count);
  showResult(
    "t16-out",
    euro(fee) + " × " + count + " participants = <span class='big-number'>" + euro(total) + "</span>"
  );
});

// ----- Task 17: 15% discount -----
const DISCOUNT_RATE = 0.15;

function calculateDiscount(fee) {
  const discount = fee * DISCOUNT_RATE;
  return {
    discount: discount,
    finalFee: fee - discount
  };
}

$("t17-btn").addEventListener("click", function () {
  const feeText = $("t17-fee").value;
  const fee = Number(feeText);

  if (feeText === "" || fee <= 0) {
    showError("t17-out", "Please enter a registration fee greater than 0.");
    return;
  }

  const result = calculateDiscount(fee);
  showResult(
    "t17-out",
    "Original fee: " + euro(fee) + "<br>" +
    "Discount (15%): −" + euro(result.discount) + "<br>" +
    "Fee after discount: <span class='big-number'>" + euro(result.finalFee) + "</span>"
  );
});

// ----- Task 18: has the event reached its capacity? -----
function hasReachedCapacity(registered, capacity) {
  return registered >= capacity;
}

$("t18-btn").addEventListener("click", function () {
  const registeredText = $("t18-registered").value;
  const capacityText = $("t18-capacity").value;
  const registered = Number(registeredText);
  const capacity = Number(capacityText);

  if (registeredText === "" || !Number.isInteger(registered) || registered < 0) {
    showError("t18-out", "Registered participants must be a whole number (0 or more).");
    return;
  }
  if (capacityText === "" || !Number.isInteger(capacity) || capacity < 1) {
    showError("t18-out", "Capacity must be a whole number of at least 1.");
    return;
  }

  if (hasReachedCapacity(registered, capacity)) {
    showInfo(
      "t18-out",
      "🔴 <strong>Capacity reached.</strong> " + registered + " / " + capacity +
      " seats are taken — registration is closed."
    );
  } else {
    const remaining = capacity - registered;
    showResult(
      "t18-out",
      "🟢 <strong>Seats available.</strong> " + registered + " / " + capacity +
      " registered — " + remaining + " seat" + (remaining === 1 ? "" : "s") + " left."
    );
  }
});

// ----- Task 19: average registration fee from an array -----
function calculateAverage(fees) {
  // reduce() adds all values together, starting from 0
  const total = fees.reduce(function (sum, fee) {
    return sum + fee;
  }, 0);
  return total / fees.length;
}

$("t19-btn").addEventListener("click", function () {
  const fees = parseNumberList($("t19-input").value);

  if (fees === null) {
    showError("t19-out", "Please enter numbers only, separated by commas (e.g. 15, 10, 25).");
    return;
  }
  if (fees.some(function (fee) { return fee < 0; })) {
    showError("t19-out", "Registration fees cannot be negative.");
    return;
  }

  const average = calculateAverage(fees);
  showResult(
    "t19-out",
    "Fees array: [" + fees.join(", ") + "] (" + fees.length + " values)<br>" +
    "Average registration fee: <span class='big-number'>" + euro(average) + "</span>"
  );
});

/* =========================================================
   INPUT AND VALIDATION (Tasks 20–23)
   ========================================================= */

// ----- Task 20: popup for a 10-digit mobile number -----
$("t20-btn").addEventListener("click", function () {
  const answer = prompt("Enter the participant's mobile number (exactly 10 digits):");

  if (answer === null) {
    showError("t20-out", "Input cancelled. No mobile number was entered.");
    return;
  }

  const mobile = answer.trim();

  if (mobile === "") {
    showError("t20-out", "The mobile number cannot be empty.");
  } else if (!/^\d+$/.test(mobile)) {
    showError("t20-out", "\"" + mobile + "\" is invalid: the mobile number must contain digits only (no letters, spaces or symbols).");
  } else if (mobile.length !== 10) {
    showError("t20-out", "\"" + mobile + "\" has " + mobile.length + " digits. The mobile number must contain exactly 10 digits.");
  } else {
    showResult("t20-out", "✔ <strong>" + mobile + "</strong> is a valid 10-digit mobile number.");
  }
});

// ----- Task 21: two popup values — numbers or strings? -----
function isNumeric(value) {
  return value.trim() !== "" && !isNaN(Number(value));
}

$("t21-btn").addEventListener("click", function () {
  const first = prompt("Enter the first value (a number or a word):");
  if (first === null) {
    showError("t21-out", "Input cancelled.");
    return;
  }

  const second = prompt("Enter the second value (a number or a word):");
  if (second === null) {
    showError("t21-out", "Input cancelled.");
    return;
  }

  if (first.trim() === "" || second.trim() === "") {
    showError("t21-out", "Both values are required. Empty input is not allowed.");
    return;
  }

  // prompt() always returns a string, so we check whether it can be converted to a number
  if (isNumeric(first) && isNumeric(second)) {
    const a = Number(first);
    const b = Number(second);
    const division = b === 0 ? "cannot divide by zero" : Number((a / b).toFixed(4));

    showResult(
      "t21-out",
      "Both values are <strong>numbers</strong> → arithmetic operations:" +
      "<ul>" +
      "<li>" + a + " + " + b + " = <strong>" + (a + b) + "</strong></li>" +
      "<li>" + a + " − " + b + " = <strong>" + (a - b) + "</strong></li>" +
      "<li>" + a + " × " + b + " = <strong>" + (a * b) + "</strong></li>" +
      "<li>" + a + " ÷ " + b + " = <strong>" + division + "</strong></li>" +
      "</ul>"
    );
  } else if (!isNumeric(first) && !isNumeric(second)) {
    showResult(
      "t21-out",
      "Both values are <strong>strings</strong> → concatenation:<br>" +
      "\"" + escapeHtml(first) + "\" + \"" + escapeHtml(second) + "\" = <strong>\"" +
      escapeHtml(first + second) + "\"</strong>"
    );
  } else {
    showError(
      "t21-out",
      "One value is a number and the other is text (\"" + first + "\", \"" + second +
      "\"). Please enter two numbers or two strings."
    );
  }
});

// ----- Task 22: participant ID must contain only numbers -----
function validateParticipantId() {
  const id = $("t22-input").value.trim();

  if (id === "") {
    showError("t22-out", "Please enter a participant ID.");
    return;
  }

  if (/^\d+$/.test(id)) {
    showResult("t22-out", "✔ Participant ID <strong>" + id + "</strong> is valid — it contains only numbers.");
  } else {
    // list the characters that are not digits, without duplicates
    const invalidChars = id.replace(/\d/g, "").split("");
    const uniqueInvalid = invalidChars.filter(function (char, index) {
      return invalidChars.indexOf(char) === index;
    });
    showError(
      "t22-out",
      "Invalid participant ID. It must contain only numbers. Not allowed: " +
      uniqueInvalid.map(function (c) { return c === " " ? "(space)" : "\"" + c + "\""; }).join(", ")
    );
  }
}

$("t22-btn").addEventListener("click", validateParticipantId);

// ----- Task 23: basic email format check -----
function checkEmail(email) {
  if (email === "") return "Please enter an email address.";
  if (email.indexOf(" ") !== -1) return "An email address cannot contain spaces.";
  if (email.indexOf("@") === -1) return "The email address is missing the @ symbol.";
  if (email.split("@").length > 2) return "The email address can contain only one @ symbol.";

  const parts = email.split("@");
  if (parts[0] === "") return "There must be a name before the @ symbol.";
  if (parts[1].indexOf(".") === -1) return "The domain after @ must contain a dot (e.g. example.com).";
  if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) return "The domain ending must have at least 2 letters (e.g. .lv, .com).";

  return ""; // empty string = no error
}

$("t23-btn").addEventListener("click", function () {
  const email = $("t23-input").value.trim();
  const error = checkEmail(email);

  if (error) {
    showError("t23-out", error);
  } else {
    showResult("t23-out", "✔ <strong>" + escapeHtml(email) + "</strong> is a valid email address.");
  }
});

/* =========================================================
   FORMS AND DATA HANDLING (Tasks 24–26)
   ========================================================= */

const participants = []; // every successful registration is stored here

const registrationForm = $("registration-form");

// Show or clear the error message under one form field
function setFieldError(fieldId, message) {
  const field = $(fieldId);
  $(fieldId + "-error").textContent = message;

  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
}

// Check every field; returns true only when the whole form is valid
function validateRegistrationForm() {
  const name = $("reg-name").value.trim();
  const email = $("reg-email").value.trim();
  const mobile = $("reg-mobile").value.trim();
  const category = $("reg-category").value;
  const date = $("reg-date").value;
  let isValid = true;

  // name: required, at least 2 characters, letters / spaces / hyphens only
  if (name === "") {
    setFieldError("reg-name", "Name is required.");
    isValid = false;
  } else if (name.length < 2) {
    setFieldError("reg-name", "Name must have at least 2 characters.");
    isValid = false;
  } else if (!/^[\p{L}\s'-]+$/u.test(name)) {
    setFieldError("reg-name", "Name can contain letters, spaces, hyphens and apostrophes only.");
    isValid = false;
  } else {
    setFieldError("reg-name", "");
  }

  // email: reuse the Task 23 check
  const emailError = checkEmail(email);
  setFieldError("reg-email", emailError);
  if (emailError) isValid = false;

  // mobile: exactly 10 digits (same rule as Task 20)
  if (mobile === "") {
    setFieldError("reg-mobile", "Mobile number is required.");
    isValid = false;
  } else if (!/^\d{10}$/.test(mobile)) {
    setFieldError("reg-mobile", "Mobile number must contain exactly 10 digits.");
    isValid = false;
  } else {
    setFieldError("reg-mobile", "");
  }

  // category: must choose one
  if (category === "") {
    setFieldError("reg-category", "Please select an event category.");
    isValid = false;
  } else {
    setFieldError("reg-category", "");
  }

  // date: required
  if (date === "") {
    setFieldError("reg-date", "Please choose a registration date.");
    isValid = false;
  } else {
    setFieldError("reg-date", "");
  }

  return isValid;
}

// ----- Task 25: show all participants in the table -----
function renderParticipantsTable() {
  const tbody = $("participants-body");

  if (participants.length === 0) {
    tbody.innerHTML =
      "<tr class='empty-row'><td colspan='6'>No participants registered yet. Submit the form in Task 24.</td></tr>";
    return;
  }

  let rows = "";
  participants.forEach(function (p, index) {
    rows +=
      "<tr>" +
      "<td>" + (index + 1) + "</td>" +
      "<td>" + escapeHtml(p.name) + "</td>" +
      "<td>" + escapeHtml(p.email) + "</td>" +
      "<td>" + escapeHtml(p.mobile) + "</td>" +
      "<td>" + escapeHtml(p.category) + "</td>" +
      "<td>" + escapeHtml(p.date) + "</td>" +
      "</tr>";
  });
  tbody.innerHTML = rows;
}

// ----- Task 26: update the participant counter -----
function updateParticipantCount() {
  const counter = $("participant-count");
  counter.textContent = participants.length;

  // restart the CSS "bump" animation
  counter.classList.remove("bump");
  void counter.offsetWidth; // forces the browser to notice the class was removed
  counter.classList.add("bump");

  if (participants.length > 0) {
    const latest = participants[participants.length - 1];
    $("t26-out").textContent = "Latest participant: " + latest.name + " (" + latest.category + ")";
  }
}

// ----- Task 24: form submit -----
registrationForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  if (!validateRegistrationForm()) {
    showError("t24-out", "Registration not submitted. Please correct the highlighted fields.");
    return;
  }

  // create a participant object and add it to the array
  const participant = {
    name: $("reg-name").value.trim(),
    email: $("reg-email").value.trim(),
    mobile: $("reg-mobile").value.trim(),
    category: $("reg-category").value,
    date: $("reg-date").value
  };
  participants.push(participant);

  renderParticipantsTable();   // Task 25
  updateParticipantCount();    // Task 26

  showResult(
    "t24-out",
    "✔ <strong>" + escapeHtml(participant.name) + "</strong> was registered successfully for a " +
    escapeHtml(participant.category) + " event. See the table in Task 25."
  );

  registrationForm.reset();
  setDefaultRegistrationDate();
});

// ----- Task 24: form reset (clear errors too) -----
registrationForm.addEventListener("reset", function () {
  ["reg-name", "reg-email", "reg-mobile", "reg-category", "reg-date"].forEach(function (id) {
    setFieldError(id, "");
  });
  $("t24-out").className = "result";
  $("t24-out").textContent = "Form cleared. Fill in the form and press Submit.";

  // the reset happens after this event, so set today's date a moment later
  setTimeout(setDefaultRegistrationDate, 0);
});

// Pre-fill today's date in YYYY-MM-DD format
function setDefaultRegistrationDate() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  $("reg-date").value = today.getFullYear() + "-" + month + "-" + day;
}

setDefaultRegistrationDate();

/* =========================================================
   OBJECTS, TIME AND EVENTS (Tasks 27–30)
   ========================================================= */

// ----- Task 27: create an event object -----

// default object so Task 28 also works before Task 27 is used
let campusEvent = {
  name: "Tech Innovation Summit",
  date: "2027-03-15",
  location: "Main Auditorium, Building A",
  availableSeats: 120
};

$("t27-btn").addEventListener("click", function () {
  const name = $("t27-name").value.trim();
  const date = $("t27-date").value;
  const location = $("t27-location").value.trim();
  const seatsText = $("t27-seats").value;
  const seats = Number(seatsText);

  if (name === "" || date === "" || location === "") {
    showError("t27-out", "Please fill in the event name, date and location.");
    return;
  }
  if (seatsText === "" || !Number.isInteger(seats) || seats < 0) {
    showError("t27-out", "Available seats must be a whole number (0 or more).");
    return;
  }

  // object literal with four properties
  campusEvent = {
    name: name,
    date: date,
    location: location,
    availableSeats: seats
  };

  showResult(
    "t27-out",
    "Event object created:" +
    "<pre>const campusEvent = " + escapeHtml(JSON.stringify(campusEvent, null, 2)) + ";</pre>" +
    "Access a property with dot notation, e.g. <code>campusEvent.location</code> → \"" +
    escapeHtml(campusEvent.location) + "\""
  );
});

// ----- Task 28: show the object in a styled information card -----
$("t28-btn").addEventListener("click", function () {
  // turn "2027-03-15" into a readable date like "Monday, 15 March 2027"
  const readableDate = new Date(campusEvent.date + "T00:00:00").toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const seatText = campusEvent.availableSeats === 0
    ? "Fully booked"
    : campusEvent.availableSeats + " seats available";

  $("t28-out").innerHTML =
    "<article class='info-card'>" +
    "<h4>" + escapeHtml(campusEvent.name) + "</h4>" +
    "<dl>" +
    "<dt>📅 Date</dt><dd>" + escapeHtml(readableDate) + "</dd>" +
    "<dt>📍 Location</dt><dd>" + escapeHtml(campusEvent.location) + "</dd>" +
    "<dt>💺 Seats</dt><dd>" + campusEvent.availableSeats + "</dd>" +
    "</dl>" +
    "<span class='seat-badge'>" + seatText + "</span>" +
    "</article>";
});

// ----- Task 29: registration countdown timer -----
let timerId = null;          // the id returned by setInterval (null = not running)
let secondsLeft = 120;       // remaining time in seconds

// show seconds as MM:SS
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

function updateTimerDisplay() {
  $("t29-display").textContent = formatTime(secondsLeft);
}

// read and check the minutes input; returns seconds or null when invalid
function readTimerMinutes() {
  const minutes = Number($("t29-minutes").value);
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 120) {
    showError("t29-out", "Please enter a whole number of minutes between 1 and 120.");
    return null;
  }
  return minutes * 60;
}

function setTimerButtons(running) {
  $("t29-start").disabled = running;
  $("t29-pause").disabled = !running;
  $("t29-minutes").disabled = running;
}

$("t29-start").addEventListener("click", function () {
  if (timerId !== null) return; // already running — never start two intervals

  // if the countdown finished, start again from the entered minutes
  if (secondsLeft === 0) {
    const seconds = readTimerMinutes();
    if (seconds === null) return;
    secondsLeft = seconds;
    updateTimerDisplay();
  }

  $("t29-display").className = "timer-display running";
  setTimerButtons(true);
  showInfo("t29-out", "⏳ Registration is open — the countdown is running.");

  // setInterval runs the function every 1000 ms (1 second)
  timerId = setInterval(function () {
    secondsLeft--;
    updateTimerDisplay();

    if (secondsLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      secondsLeft = 0;
      $("t29-display").className = "timer-display finished";
      setTimerButtons(false);
      showError("t29-out", "Time is up — registration is now closed!");
    }
  }, 1000);
});

$("t29-pause").addEventListener("click", function () {
  clearInterval(timerId);
  timerId = null;
  $("t29-display").className = "timer-display";
  setTimerButtons(false);
  showInfo("t29-out", "⏸ Paused at " + formatTime(secondsLeft) + ". Press Start to continue.");
});

$("t29-reset").addEventListener("click", function () {
  const seconds = readTimerMinutes();
  if (seconds === null) return;

  clearInterval(timerId);
  timerId = null;
  secondsLeft = seconds;
  updateTimerDisplay();
  $("t29-display").className = "timer-display";
  setTimerButtons(false);
  showInfo("t29-out", "↺ Timer reset to " + formatTime(secondsLeft) + ".");
});

// when the minutes input changes (and the timer is stopped), update the display
$("t29-minutes").addEventListener("input", function () {
  if (timerId !== null) return;
  const minutes = Number(this.value);
  if (Number.isInteger(minutes) && minutes >= 1 && minutes <= 120) {
    secondsLeft = minutes * 60;
    updateTimerDisplay();
    $("t29-display").className = "timer-display";
  }
});

// ----- Task 30: double-click changes the card background colour -----
const cardColours = [
  { name: "White", value: "#ffffff" },
  { name: "Soft Coral", value: "#fde2db" },
  { name: "Mint", value: "#d8f1ec" },
  { name: "Sunshine", value: "#fdf0c8" },
  { name: "Sky Blue", value: "#dbe7f8" },
  { name: "Lavender", value: "#e9e1f7" }
];
let colourIndex = 0;

function changeCardColour() {
  // move to the next colour; % wraps back to 0 after the last colour
  colourIndex = (colourIndex + 1) % cardColours.length;
  const colour = cardColours[colourIndex];

  $("t30-card").style.backgroundColor = colour.value;
  showResult(
    "t30-out",
    "Current background: <strong>" + colour.name + "</strong> (" + colour.value + ")"
  );
}

$("t30-card").addEventListener("dblclick", changeCardColour);

// keyboard users: pressing Enter on the focused card does the same
$("t30-card").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    changeCardColour();
  }
});
