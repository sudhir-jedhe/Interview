# Enterprise-Grade React Form Example

export const sanitize = {

  username: (value) =>

    value.replace(

      /[^a-zA-Z0-9_]/g,

      ""

    ),

  mobile: (value) =>

    value.replace(/\D/g, ""),

  search: (value) =>

    value.replace(

      /[^a-zA-Z0-9 ]/g,

      ""

    ),

  name: (value) =>

    value.replace(

      /[^a-zA-Z ]/g,

      ""

    ),

};

Usage:

const username =

  sanitize.username(input);

``

