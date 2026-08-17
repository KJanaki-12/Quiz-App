# 🧠 Quiz App

A simple and interactive **Quiz Application** built using **HTML, CSS, and JavaScript**. The application allows users to select a quiz category, answer questions, check their answers, track their score, and complete a 10-question quiz.

The main purpose of this project is to practice **JavaScript DOM manipulation, event handling, JSON data handling, conditional logic, and dynamic UI updates**.

---

## 📖 Project Overview

This Quiz App tests the user's knowledge across different categories.

The application provides four quiz sections:

* 🌎 General Knowledge
* 🔬 Science
* ➗ Mathematics
* 📜 History

After selecting a category, the application displays questions from the selected section. The user answers each question, submits the answer, and receives feedback based on whether the answer is correct.

After completing **10 questions**, the quiz ends and the user's final score is displayed.

---

## 🎯 Project Objectives

* Build an interactive quiz application using JavaScript.
* Practice manipulating DOM elements dynamically.
* Load quiz questions from a JSON file.
* Display different questions based on the selected category.
* Accept different types of answers.
* Check submitted answers automatically.
* Maintain and update the user's score.
* Navigate through multiple questions.
* Display the final score after completing the quiz.

---

## ✨ Features

* 📚 Four quiz categories
* ❓ Dynamic question rendering
* 🔘 Multiple-choice questions
* ✍️ Text-based answers
* 🔢 Number-based answers
* ✅ Automatic answer checking
* 📊 Real-time score tracking
* ➡️ Next Question functionality
* 🏁 Quiz completion after 10 questions
* 🔄 Return to the home page after completing the quiz
* 📱 Responsive user interface

---

## 🖥️ App Structure

The application is divided into six main functionalities.

### 1️⃣ Section Selection

The home page displays four categories:

```text
General Knowledge
Science
Mathematics
History
```

The user selects one category to start the quiz.

---

### 2️⃣ Question Rendering

After selecting a category, JavaScript retrieves the corresponding questions from the quiz data.

The selected question is then dynamically displayed on the page.

The question can contain different answer formats depending on the question type.

---

### 3️⃣ Answer Submission

The user submits an answer based on the question type.

The application supports:

* Multiple-choice answers
* Text answers
* Number answers

---

### 4️⃣ Answer Checking

After the user submits an answer, JavaScript compares the submitted answer with the correct answer stored in the quiz data.

If the answer is correct:

```text
Correct Answer
      ↓
Score increases by 1
```

If the answer is incorrect:

```text
Wrong Answer
      ↓
Score remains unchanged
```

---

### 5️⃣ Next Question

After submitting an answer, the user can click **Next Question** to continue.

The application loads the next question and updates the question number.

---

### 6️⃣ Quiz Ending

After the user completes **10 questions**:

```text
10 Questions Completed
        ↓
Calculate Final Score
        ↓
Display Result
        ↓
Return to Home Page
```

The final score shows how many questions the user answered correctly.

---

## 🔄 Application Flow

```text
Home Page
    ↓
Select Category
    ↓
Load Questions
    ↓
Display Question
    ↓
Submit Answer
    ↓
Check Answer
    ↓
Update Score
    ↓
Next Question
    ↓
Repeat Until 10 Questions
    ↓
Display Final Score
    ↓
Return to Home Page
```

---

## 🧠 JavaScript Logic

### Loading Quiz Data

The quiz questions are stored in a JSON file.

JavaScript uses the `fetch()` method to load the data:

```javascript
fetch('quiz-data.json')
    .then(response => response.json())
    .then(data => {
        quizData = data;
    });
```

The application then uses this data to display questions based on the selected category.

---

### Selecting a Section

When the user selects a category, the application identifies the selected section and loads the corresponding questions.

For example:

```text
User selects Science
        ↓
Find Science questions
        ↓
Display first question
```

---

### Rendering Questions

JavaScript dynamically updates the DOM to display:

* Question number
* Question text
* Answer options/input
* Submit button
* Next Question button

This allows the same page to display different questions without reloading the browser.

---

### Checking Answers

When the user submits an answer:

1. Get the user's answer.
2. Get the correct answer from the quiz data.
3. Compare both answers.
4. Increase the score if the answer is correct.
5. Move to the next question.

---

### Score Management

The application maintains a score variable.

For every correct answer:

```javascript
score++;
```

The score is updated throughout the quiz and displayed at the end.

---

## 🛠️ Technologies Used

* **HTML5** – Structure of the application
* **CSS3** – Styling and responsive design
* **JavaScript (ES6)** – Application logic and DOM manipulation
* **JSON** – Storing quiz questions and answers

---

## 📸 Screenshots

### 🏠 Home Page

![Home Page](Images/Home.jpg)

### ✅ Correct Answer

![Correct Answer](Images/CorrectAnswer.jpg)

### ❌ Wrong Answer

![Wrong Answer](Images/WrongAnswer.jpg)

### Input Answer

![Input Answer](Images/InputAnswer.jpg)

### 🏆 Final Result

![Final Result](Images/QuizDone.jpg)

---

## 💡 Why I Built This Project

I built this project to strengthen my understanding of JavaScript and frontend development by creating an application that responds to user actions and dynamically changes the webpage.

Instead of creating a static webpage, this project helped me understand how JavaScript can control the UI, manage application state, process user input, and work with external JSON data.

---

## 💼 Real-World Applications

The concepts used in this project are applicable to:

* Online examination systems
* E-learning platforms
* Educational applications
* Knowledge-testing platforms
* Certification practice tests
* Employee training applications
* Online assessment systems

---

## 👩‍💻 Author

**Janaki Kenchugundu**

GitHub:
https://github.com/KJanaki-12

---

⭐ If you like this project, consider giving it a **Star** on GitHub!
