
      const input = document.getElementById("type");
      const output = document.getElementById("output");

      input.addEventListener("input", () => {
        output.textContent = input.value;
      });
  