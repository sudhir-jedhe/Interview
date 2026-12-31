# What Is Event Capturing

87. ### What is event capturing

    Event capturing is a type of event propagation where the event is first captured by the outermost element, and then successively triggers on the descendants (children) of the target element in the same nesting hierarchy till it reaches the innermost target DOM element.

    You need to pass `true` value for `addEventListener` method to trigger event handlers in event capturing phase.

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
        },
        true
      );

      child.addEventListener("click", function () {
        console.log("Child");
      });
    </script>
    // Parent
    // Child
    ```

    **[⬆ Back to Top](#table-of-contents)**

