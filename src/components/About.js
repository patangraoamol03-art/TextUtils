import React from "react";

function About(props) {
  return (
    <div
      className={`container text-justify my-5 py-2 text-${props.Mode === "dark" ? "light" : "dark"
        }`}
    >
      <h1>
        About TextUtils
      </h1>
      <p>
        TextUtils is a simple web-based application that helps users perform
        different operations on text without any complicated process. Whether
        you want to change the case of your text, remove unwanted spaces, or
        check the number of words in a paragraph, everything is available in
        one place. The main idea behind this application is to make everyday
        text-related tasks quicker and easier.
      </p>
      <p>
        You can use TextUtils directly through your browser. There is no need
        to install additional software or create an account. Just enter your
        text, choose the operation you want to perform, and get the result.
        The application is designed to be straightforward so that anyone can
        use it without technical knowledge.
      </p>
      <h2>What Can You Do With TextUtils?</h2>
      <p>
        TextUtils provides several useful options for working with text.
        Instead of manually editing every sentence or paragraph, you can use
        the available tools to perform common operations within seconds.
        These features are helpful for students, developers, writers, and
        anyone who regularly works with written content.
      </p>
      <p>
        One of the basic features is <strong>case conversion</strong>. You can
        convert your text into uppercase or lowercase depending on your
        requirement. There are also options to capitalize the first letter
        of sentences and words, which can be useful when correcting the
        formatting of copied content.
      </p>
      <p>
        Another useful option is <strong>text cleaning</strong>. Sometimes,
        text copied from different websites or documents contains unnecessary
        spaces and formatting issues. TextUtils helps remove extra spaces
        and makes the content cleaner. You can also reverse text when you
        need to display characters in the opposite order.
      </p>
      <h2>Understand Your Text Better</h2>
      <p>
        Apart from changing text, it is also important to understand its
        length and structure. TextUtils includes a word and character
        counting feature that provides useful information about the entered
        content. This can be helpful when writing assignments, preparing
        articles, creating social media posts, or working with content that
        has specific word limits.
      </p>
      <p>
        The application also provides an estimated reading time, allowing
        users to get an idea of how long it might take to read their content.
        These small utilities can be useful when preparing text for different
        platforms and audiences.
      </p>
      <h2>Designed for a Simple Experience</h2>
      <p>
        A good utility application should not make simple tasks complicated.
        That is why TextUtils focuses on a clean layout and easy navigation.
        The different operations are presented in an understandable way,
        allowing users to find the required feature without spending time
        learning how the application works.
      </p>
      <p>
        The application also supports light and dark modes. Users can switch
        between these themes depending on their preference and the environment
        in which they are working. The interface is designed to remain
        comfortable to use across different screen sizes and devices.
      </p>
      <h2>Who Can Use TextUtils?</h2>
      <p>
        TextUtils is suitable for people with different needs. Students can
        use it to format their assignments and check word counts. Writers
        can use it to clean up paragraphs and make quick formatting changes.
        Developers can use its string-related operations while working on
        programming tasks. Even for simple everyday activities, having these
        utilities available in one place can save time.
      </p>
      <p>
        You do not need to be an experienced computer user to work with
        TextUtils. The features are designed around common requirements,
        making the application useful for beginners as well as regular
        computer users.
      </p>
      <h2>Technology and Development</h2>
      <p>
        TextUtils is built using modern web development technologies.
        React.js is used to create the user interface and manage the
        application's interactive elements. JavaScript handles the text
        operations and allows the application to respond to user actions
        without requiring a page reload for every operation.
      </p>
      <p>
        Developing an application like this also involves paying attention
        to usability, component structure, and performance. Each feature
        should work correctly while keeping the overall experience simple.
        The application provides an opportunity to understand how frontend
        technologies can be used to build practical solutions for everyday
        problems.
      </p>
      <h2>Future Improvements</h2>
      <p>
        TextUtils can continue to grow by introducing more useful features.
        Some possible improvements include additional text formatting
        options, case conversion methods, better text analysis, and tools
        for comparing two different text inputs. The aim is to add features
        that solve real problems rather than making the application
        unnecessarily complicated.
      </p>
      <p>
        Improving the user interface, making the application more accessible,
        and ensuring that existing features work smoothly are also important
        parts of its development. User suggestions and feedback can help
        identify which improvements would be most valuable.
      </p>
      <h2>Our Goal</h2>
      <p>
        The goal of TextUtils is straightforward: provide useful text
        operations through a single, accessible platform. It brings together
        commonly needed features so users do not have to visit multiple
        websites for simple tasks.
      </p>
      <p>
        Whether you need to make a quick formatting change, calculate the
        length of a paragraph, or clean up copied text, TextUtils is here
        to make the process easier. Explore the available features and
        make your everyday text-related work a little more convenient.
      </p>
    </div>
  );
}

export default About
