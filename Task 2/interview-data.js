/**
 * Task Pulse - JS Interview Questions & Key Concepts Data
 */
const INTERVIEW_QUESTIONS = [
  {
    id: 1,
    question: "1. How do you select elements in the DOM?",
    summary: "DOM elements can be selected using modern query selectors (querySelector, querySelectorAll) or legacy methods (getElementById, getElementsByClassName).",
    answer: `
      <p>JavaScript provides several methods to select elements from the Document Object Model (DOM):</p>
      <ul>
        <li><strong><code>document.querySelector(selector)</code>:</strong> Returns the <em>first</em> element matching a CSS selector (e.g., <code>'#taskInput'</code> or <code>'.task-item'</code>).</li>
        <li><strong><code>document.querySelectorAll(selector)</code>:</strong> Returns a static <code>NodeList</code> containing <em>all</em> matching elements.</li>
        <li><strong><code>document.getElementById('id')</code>:</strong> Fast direct lookup for elements with a specific ID.</li>
        <li><strong><code>document.getElementsByClassName('class')</code>:</strong> Returns a live <code>HTMLCollection</code> of matching class elements.</li>
      </ul>
      <div class="code-block">
<span class="comment">// Examples in TaskPulse:</span>
<span class="keyword">const</span> taskInput = document.<span class="function">querySelector</span>(<span class="string">'#taskInput'</span>);
<span class="keyword">const</span> allFilterBtns = document.<span class="function">querySelectorAll</span>(<span class="string">'.nav-item'</span>);
      </div>
    `
  },
  {
    id: 2,
    question: "2. What are event listeners?",
    summary: "Event listeners are functions that wait for specific user interactions or browser events and execute code in response.",
    answer: `
      <p>An <strong>Event Listener</strong> attaches an event handler function to an element without overwriting existing handlers. It uses the <code>addEventListener()</code> method.</p>
      <p>Syntax: <code>element.addEventListener(eventType, handlerFunction, options)</code></p>
      <div class="code-block">
<span class="comment">// Listening for a form submit event:</span>
<span class="keyword">const</span> form = document.<span class="function">querySelector</span>(<span class="string">'#taskForm'</span>);
form.<span class="function">addEventListener</span>(<span class="string">'submit'</span>, (event) => {
  event.<span class="function">preventDefault</span>();
  <span class="function">addNewTask</span>();
});
      </div>
    `
  },
  {
    id: 3,
    question: "3. Explain event delegation.",
    summary: "Event delegation attaches a single event listener to a parent container to handle events on current and dynamically added child elements via bubbling.",
    answer: `
      <p><strong>Event Delegation</strong> is a technique where instead of adding an event listener to every individual item (e.g., each delete button in a list), you attach <em>one</em> listener to a parent element (e.g., <code>&lt;ul id="taskList"&gt;</code>).</p>
      <p>When an action happens on a child element, the event bubbles up to the parent. We inspect <code>e.target</code> to determine which child triggered the event.</p>
      <p><strong>Key Benefits:</strong></p>
      <ul>
        <li>Dramatically reduces memory usage.</li>
        <li>Automatically works for dynamically added tasks without re-binding listeners!</li>
      </ul>
      <div class="code-block">
<span class="comment">// Example used in our To-Do App task list:</span>
taskList.<span class="function">addEventListener</span>(<span class="string">'click'</span>, (e) => {
  <span class="keyword">if</span> (e.target.<span class="function">closest</span>(<span class="string">'.del-btn'</span>)) {
    <span class="keyword">const</span> taskId = e.target.<span class="function">closest</span>(<span class="string">'.task-row'</span>).dataset.id;
    <span class="function">deleteTask</span>(taskId);
  }
});
      </div>
    `
  },
  {
    id: 4,
    question: "4. How do you prevent default behavior in JS?",
    summary: "event.preventDefault() stops the default browser behavior associated with a trigger event.",
    answer: `
      <p>Calling <code>event.preventDefault()</code> inside an event handler prevents the browser's default action for that event.</p>
      <p><strong>Common Use Cases:</strong></p>
      <ul>
        <li>Stopping HTML form submission from reloading the page.</li>
        <li>Preventing a link <code>&lt;a href="#"&gt;</code> from jumping to the top of the page.</li>
        <li>Blocking default drag-and-drop or context menu actions.</li>
      </ul>
      <div class="code-block">
taskForm.<span class="function">addEventListener</span>(<span class="string">'submit'</span>, (e) => {
  e.<span class="function">preventDefault</span>(); <span class="comment">// Stops page refresh!</span>
  <span class="function">handleFormSubmit</span>();
});
      </div>
    `
  },
  {
    id: 5,
    question: "5. What is the difference between var, let, and const?",
    summary: "var is function-scoped; let and const are block-scoped. const prevents variable re-assignment.",
    answer: `
      <p>JavaScript ES6 introduced <code>let</code> and <code>const</code> to replace <code>var</code> for safer variable declarations:</p>
      <ul>
        <li><strong><code>var</code>:</strong> Function-scoped, hoisted to top with <code>undefined</code>. Can be re-declared & re-assigned.</li>
        <li><strong><code>let</code>:</strong> Block-scoped <code>{ ... }</code>, hoisted into Temporal Dead Zone (TDZ). Can be re-assigned, but NOT re-declared in the same scope.</li>
        <li><strong><code>const</code>:</strong> Block-scoped, must be initialized at declaration. CANNOT be re-assigned. (Note: Object properties/array items inside a const can still be mutated).</li>
      </ul>
      <div class="code-block">
<span class="keyword">var</span> oldWay = <span class="string">"Function scope"</span>;
<span class="keyword">let</span> activeFilter = <span class="string">"all"</span>; <span class="comment">// Can change later</span>
<span class="keyword">const</span> APP_NAME = <span class="string">"TaskPulse"</span>; <span class="comment">// Read-only reference</span>
      </div>
    `
  },
  {
    id: 6,
    question: "6. How does bubbling and capturing work in events?",
    summary: "Event propagation occurs in three phases: Capturing (down from window to target), Target, and Bubbling (up from target to window).",
    answer: `
      <p>When an event occurs on a DOM element, it passes through 3 distinct propagation phases:</p>
      <ol>
        <li><strong>Capturing Phase:</strong> The event travels downward from the <code>window</code> through DOM ancestors to the target element.</li>
        <li><strong>Target Phase:</strong> The event reaches the target element.</li>
        <li><strong>Bubbling Phase:</strong> The event travels back upwards from the target element through ancestors to the <code>window</code>.</li>
      </ol>
      <p>By default, <code>addEventListener</code> listens during the <strong>Bubbling phase</strong> (unless 3rd parameter <code>useCapture</code> is set to <code>true</code>). You can call <code>e.stopPropagation()</code> to stop event propagation.</p>
    `
  },
  {
    id: 7,
    question: "7. How do you add and remove classes in JS?",
    summary: "Use the element.classList property methods: add(), remove(), toggle(), and contains().",
    answer: `
      <p>The <code>element.classList</code> API provides clean and safe methods to mutate element CSS classes:</p>
      <ul>
        <li><code>element.classList.add('className')</code>: Adds class.</li>
        <li><code>element.classList.remove('className')</code>: Removes class.</li>
        <li><code>element.classList.toggle('className')</code>: Toggles class on/off.</li>
        <li><code>element.classList.contains('className')</code>: Returns <code>true</code> if class exists.</li>
      </ul>
      <div class="code-block">
<span class="comment">// Toggling completed styling on a task item:</span>
taskRow.classList.<span class="function">toggle</span>(<span class="string">'completed'</span>);

<span class="comment">// Showing/Hiding elements:</span>
emptyState.classList.<span class="function">add</span>(<span class="string">'hidden'</span>);
      </div>
    `
  },
  {
    id: 8,
    question: "8. What is closure in JavaScript?",
    summary: "A closure is a function bundled together with references to its surrounding lexical environment.",
    answer: `
      <p>A <strong>Closure</strong> gives an inner function access to variables in its outer enclosing scope even after that outer function has finished executing.</p>
      <div class="code-block">
<span class="keyword">function</span> <span class="function">createCounter</span>() {
  <span class="keyword">let</span> count = 0; <span class="comment">// Private state retained by closure</span>
  <span class="keyword">return</span> <span class="keyword">function</span>() {
    count++;
    <span class="keyword">return</span> count;
  };
}

<span class="keyword">const</span> counter = <span class="function">createCounter</span>();
console.<span class="function">log</span>(counter()); <span class="comment">// 1</span>
console.<span class="function">log</span>(counter()); <span class="comment">// 2</span>
      </div>
    `
  },
  {
    id: 9,
    question: "9. Explain arrow functions.",
    summary: "Arrow functions provide a concise syntax for function expressions and lexically bind the 'this' value.",
    answer: `
      <p>Arrow functions (introduced in ES6) provide a shorter syntax for writing function expressions.</p>
      <p><strong>Key Features:</strong></p>
      <ul>
        <li>Concise syntax: <code>const double = x => x * 2;</code></li>
        <li><strong>Lexical <code>this</code>:</strong> Arrow functions do NOT bind their own <code>this</code> context; they inherit <code>this</code> from the enclosing scope.</li>
        <li>Cannot be used as constructors (no <code>new</code> keyword) and have no <code>arguments</code> object.</li>
      </ul>
      <div class="code-block">
<span class="comment">// Standard Function vs Arrow Function:</span>
<span class="keyword">const</span> filterActive = tasks.<span class="function">filter</span>(task => !task.completed);
      </div>
    `
  },
  {
    id: 10,
    question: "10. What is the difference between == and ===?",
    summary: "== compares value after type coercion; === compares value and type strictly without coercion.",
    answer: `
      <p>The main difference lies in <strong>Type Coercion</strong>:</p>
      <ul>
        <li><strong>Loose Equality (<code>==</code>):</strong> Converts operand types before comparison. E.g., <code>5 == "5"</code> evaluates to <code>true</code>.</li>
        <li><strong>Strict Equality (<code>===</code>):</strong> Checks both value AND data type without converting. E.g., <code>5 === "5"</code> evaluates to <code>false</code>.</li>
      </ul>
      <div class="code-block">
console.<span class="function">log</span>(0 == false);   <span class="comment">// true  (Coerced)</span>
console.<span class="function">log</span>(0 === false);  <span class="comment">// false (Strict)</span>
console.<span class="function">log</span>(null == undefined);  <span class="comment">// true</span>
console.<span class="function">log</span>(null === undefined); <span class="comment">// false</span>
      </div>
    `
  }
];
