# How React Helps Prevent XSS

React automatically escapes values rendered in JSX.

const userInput =

  '<script>alert("XSS")</script>';

return <div>{userInput}</div>;

React renders:

&lt;script&gt;alert("XSS")&lt;/script&gt;

``

![](../../../Assets/images/extracted/23-how-react-helps-prevent-xss-ac1a2158-01.png)

instead of executing the script.

This is one of the biggest built-in XSS protections in React.

---

