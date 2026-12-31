# Production-Grade React Example

export const sanitize = {

  username: (value) =>

    value.replace(

      /[^a-zA-Z0-9_]/g,

      ""

    ),

  name: (value) =>

    value.replace(

      /[^a-zA-Z ]/g,

      ""

    ),

  phone: (value) =>

    value.replace(/\D/g, ""),

  search: (value) =>

    value.replace(

      /[^a-zA-Z0-9 ]/g,

      ""

    ),

};

Usage:

const username =

  sanitize.username(value);

---

