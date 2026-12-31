# What Is Event Bubbling

86. ### What is event bubbling

    Event bubbling is a type of event propagation where the event first triggers on the innermost target element, and then successively triggers on the ancestors (parents) of the target element in the same nesting hierarchy till it reaches the outermost DOM element(i.e, global window object).

    By default, event handlers triggered in event bubbling phase as shown below,

    ```javascript
    <div>
      <button class="child">Hello</button>
    </div>

    <script>
      const parent = document.querySelector("div");
      const child = document.querySelector(".child");

      parent.addEventListener("click",
        function () {
          console.log("Parent");
        }
      );

      child.addEventListener("click", function () {
        console.log("Child");
      });
    </script>
    // Child
    // Parent
    ```

    **[⬆ Back to Top](#table-of-contents)**

