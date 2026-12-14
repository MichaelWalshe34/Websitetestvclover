(() => {
  const panel = document.querySelector(".console");
  const visits = [...panel.querySelectorAll(".switches button")];
  const readings = panel.querySelector(".readings");
  const finding = panel.querySelector(".finding");
  const data = [
    {
      label: "Free space",
      values: ["4 GB", "68 GB"],
      text: [
        "Only 4 GB remains on the 256 GB system drive. Check which folders account for the space and agree on what can be removed.",
        "64 GB recovered. The low-space warning has cleared. Check the stop errors before closing the ticket."
      ]
    },
    {
      label: "Memory in use",
      values: ["92%", "57%"],
      text: [
        "Memory use climbed during the sample. Compare the processes using the most memory while the slowdown is happening.",
        "Usage is 35 percentage points lower. Repeat the same workload to see whether the slowdown returns."
      ],
      samples: [[41,48,45,60,65,62,69,82,79,85,90,92],[48,52,53,55,54,56,55,57,59,60,58,57]]
    },
    {
      label: "Stop errors",
      values: ["1", "2"],
      text: [
        "Monday, 09:14 · Windows recorded a stop error. Save the timestamp and code for comparison with any further crashes.",
        "Wednesday, 11:32 · A second stop error followed the clean-up. Compare both crash records. There is no evidence yet that storage caused either crash."
      ]
    }
  ];
  let visit = 0;
  let selected = 0;
  const buttons = data.map((item, i) => {
    const button = document.createElement("button");
    button.append(item.label, document.createElement("strong"));
    button.onclick = () => {
      selected = i;
      render();
    };
    readings.append(button);
    return button;
  });
  visits.forEach((button, i) => {
    button.onclick = () => {
      visit = i;
      render();
    };
  });

  function render() {
    visits.forEach((button, i) => button.setAttribute("aria-pressed", i === visit));
    buttons.forEach((button, i) => {
      button.setAttribute("aria-pressed", i === selected);
      button.lastChild.textContent = data[i].values[visit];
    });
    const item = data[selected];
    const title = document.createElement("h3");
    title.textContent = item.label + " · " + item.values[visit];
    const text = document.createElement("p");
    text.textContent = item.text[visit];
    finding.replaceChildren(title, text);
    if (item.samples) {
      const chart = document.createElement("div");
      chart.className = "bars";
      chart.setAttribute("role", "img");
      chart.setAttribute("aria-label", "Memory use over one minute in percent, " + item.samples[visit].join(", "));
      item.samples[visit].forEach(value => {
        const bar = document.createElement("span");
        bar.style.height = value + "%";
        chart.append(bar);
      });
      finding.append(chart, "Memory use · Last minute · 0–100%");
    }
  }
  render();
  panel.hidden = false;
})();
