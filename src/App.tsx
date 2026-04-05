/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";

const TASKS = [
  {
    id: 1,
    type: "Bar Chart",
    title: "Internet Usage by Age Group",
    description:
      "The bar chart below shows the percentage of people in different age groups who used the internet daily in a European country in 2005 and 2015.\n\nSummarize the information by selecting and reporting the main features and making comparisons where relevant.",
    chartData: {
      type: "bar",
      labels: ["16–24", "25–34", "35–44", "45–54", "55–64", "65+"],
      datasets: [
        { label: "2005", values: [70, 60, 48, 34, 22, 10] },
        { label: "2015", values: [95, 90, 82, 70, 55, 35] },
      ],
    },
    sampleAnswer: {
      band65: `The bar chart shows how the percentage of daily internet users changed across six age groups between 2005 and 2015 in a European country.

Overall, internet usage increased in all age groups over the ten-year period. The youngest group had the highest usage in both years, while older people used the internet much less.

In 2005, 70% of 16–24 year olds used the internet every day, and this figure rose to 95% in 2015. Similarly, 25–34 year olds increased from 60% to 90%. The middle-aged groups also showed growth, with 35–44 year olds going from 48% to 82%, and 45–54 year olds rising from 34% to 70%.

The two oldest age groups had the lowest usage in both years, but they also showed significant increases. The 55–64 group more than doubled from 22% to 55%, and those aged 65 and above grew from just 10% to 35%, which is the largest relative increase in the chart.

In conclusion, internet use became much more widespread across all generations, though younger people still used it more than older ones.`,

      band75: `The bar chart illustrates the proportion of daily internet users across six age groups in a European country, comparing figures from 2005 and 2015.

Overall, internet usage rose substantially across all demographics over the decade, with younger age groups consistently recording higher rates than their older counterparts. Notably, the oldest cohort experienced the most dramatic relative growth, despite remaining the least frequent users overall.

In 2005, daily internet use was highest among those aged 16–24, at 70%, followed closely by the 25–34 group at 60%. By 2015, both figures had risen sharply to 95% and 90% respectively, suggesting near-universal adoption among younger adults. The 35–44 and 45–54 age groups followed a comparable upward trend, climbing from 48% to 82% and from 34% to 70% respectively.

The two oldest groups, while considerably lower in absolute terms, showed the most striking proportional gains. Usage among 55–64 year olds more than doubled from 22% to 55%, and those aged 65 and over saw a threefold increase, rising from 10% to 35%. This suggests that internet access expanded significantly even among demographics traditionally associated with lower digital engagement.`,

      band50: `The bar chart gives information about the percentage of people in six different age groups who used the internet every day in a European country in 2005 and 2015. 

In 2005, the 16-24 age group had the highest percentage at 70%. Then in 2015 it increased to 95%. For the 25-34 group, the percentage was 60% in 2005 and it went up to 90% in 2015. The 35-44 group also increased from 48% to 82%. 

Next, the 45-54 group was 34% in 2005 and it rose to 70% in 2015. The 55-64 group was 22% and it became 55% in 2015. Finally, the 65+ group was the lowest. It was only 10% in 2005 but it grew to 35% in 2015. 

In conclusion, all age groups used the internet more in 2015 than 2005. The young people used it more than the old people in both years.`,

      keySentences: [
        {
          sentence: "Overall, internet usage increased in all age groups over the ten-year period.",
          why: "This is a clear overview statement placed early in the response. IELTS examiners reward candidates who identify the main trend across the whole chart, not just individual figures. The word 'overall' signals this is a summary, not a detail."
        },
        {
          sentence: "The 55–64 group more than doubled from 22% to 55%, and those aged 65 and above grew from just 10% to 35%, which is the largest relative increase in the chart.",
          why: "This sentence does three things well: it uses precise data (22% to 55%), a mathematical comparison ('more than doubled'), and identifies a notable feature ('largest relative increase'). Highlighting standout data points shows analytical thinking, which is rewarded at Band 6.5 and above."
        },
        {
          sentence: "Similarly, 25–34 year olds increased from 60% to 90%.",
          why: "The linking word 'similarly' connects this sentence to the previous one, showing coherence. The sentence is concise and data-specific, avoiding vague language like 'went up a lot.'"
        },
      ],
      upgradeTips: [
        {
          label: "Vocabulary",
          band65example: "internet usage increased in all age groups",
          band75example: "internet usage rose substantially across all demographics",
          tip: "'Substantially' is more precise than 'increased', and 'demographics' is a more academic term than 'age groups', signalling a wider vocabulary range."
        },
        {
          label: "Sentence Structure",
          band65example: "The 55–64 group more than doubled from 22% to 55%, and those aged 65 and above grew from just 10% to 35.",
          band75example: "Usage among 55–64 year olds more than doubled from 22% to 55%, and those aged 65 and over saw a threefold increase, rising from 10% to 35%.",
          tip: "The Band 7.5 version uses a participle clause ('rising from...') and a noun phrase ('a threefold increase') to add grammatical variety and conciseness."
        },
        {
          label: "Data Integration",
          band65example: "this figure rose to 95% in 2015",
          band75example: "both figures had risen sharply to 95% and 90% respectively",
          tip: "Grouping two data points into one sentence using 'respectively' makes the writing more efficient and demonstrates control of academic style."
        },
        {
          label: "Cohesion",
          band65example: "In conclusion, internet use became much more widespread",
          band75example: "Notably, the oldest cohort experienced the most dramatic relative growth, despite remaining the least frequent users overall.",
          tip: "Instead of a generic conclusion, the Band 7.5 answer uses 'Notably' to highlight a key contrast, which adds analytical depth rather than simply summarising."
        },
      ],
      strategy: [
        { title: "Step 1: Paraphrase", text: "Start by rewriting the prompt in your own words. Use synonyms like 'proportion' for 'percentage' or 'illustrates' for 'shows' to demonstrate vocabulary range." },
        { title: "Step 2: The Overview", text: "Identify the most obvious trend. For this bar chart, note that all groups increased and younger people consistently used the internet more than older ones." },
        { title: "Step 3: Group Data", text: "Don't describe every bar individually. Group the younger cohorts (16-34) and contrast them with the older ones (55+) to make logical comparisons." },
        { title: "Step 4: Use Comparisons", text: "Use comparative language like 'more than doubled', 'sharply', or 'consistently higher' to show you are analyzing the data, not just listing it." }
      ],
    },
  },

  {
    id: 2,
    type: "Line Graph",
    title: "CO₂ Emissions per Country",
    description:
      "The line graph below shows CO₂ emissions (in millions of tonnes) for four countries between 1990 and 2020.\n\nSummarize the information by selecting and reporting the main features and making comparisons where relevant.",
    chartData: {
      type: "line",
      labels: ["1990", "1995", "2000", "2005", "2010", "2015", "2020"],
      datasets: [
        { label: "USA", values: [5000, 5200, 5700, 5900, 5400, 5200, 4800] },
        { label: "China", values: [2200, 2800, 3300, 5000, 7200, 9000, 9800] },
        { label: "Germany", values: [1000, 900, 850, 820, 780, 720, 650] },
        { label: "India", values: [600, 750, 950, 1200, 1600, 2100, 2500] },
      ],
    },
    sampleAnswer: {
      band65: `The line graph shows CO₂ emissions in millions of tonnes for four countries — the USA, China, Germany, and India — from 1990 to 2020.

Overall, China and India saw large increases in emissions over the period, while Germany's emissions fell steadily. The USA's emissions rose and then declined.

In 1990, the USA had the highest emissions at around 5,000 million tonnes, followed by China at 2,200, Germany at 1,000, and India at 600. By 2020, China had become the largest emitter by far, reaching approximately 9,800 million tonnes, which is almost five times its 1990 level.

The USA's emissions climbed to a peak of about 5,900 million tonnes in 2005 before falling gradually to 4,800 by 2020. In contrast, Germany showed a consistent decrease throughout the whole period, dropping from 1,000 to around 650 million tonnes.

India's emissions grew steadily from 600 to 2,500 million tonnes, although they remained much lower than those of China and the USA throughout the period.

In summary, China's dramatic rise is the most notable trend, while Germany is the only country to have reduced its emissions consistently.`,

      band75: `The line graph illustrates the volume of CO₂ emissions, measured in millions of tonnes, produced by four countries — the USA, China, Germany, and India — over a thirty-year period from 1990 to 2020.

Overall, the most striking trend is China's dramatic and sustained rise, which transformed it from the second-largest emitter in 1990 to by far the largest by 2020. Germany stands in clear contrast, being the only country to record a consistent reduction across the entire period.

In 1990, the USA dominated with approximately 5,000 million tonnes, nearly double China's figure of 2,200 million tonnes. The USA continued to rise, peaking at around 5,900 million tonnes in 2005, before embarking on a gradual decline to 4,800 million tonnes by 2020. China, meanwhile, grew at an accelerating pace, surpassing the USA around 2005 and ultimately reaching approximately 9,800 million tonnes — more than four times its 1990 level.

Germany experienced a steady downward trajectory throughout the period, falling from 1,000 to around 650 million tonnes. India, while considerably lower in absolute terms, saw consistent growth from 600 to 2,500 million tonnes, indicating a rapidly industrialising economy.`,

      band50: `The line graph shows the CO2 emissions in millions of tonnes for four countries between 1990 and 2020. The countries are USA, China, Germany and India. 

In 1990, USA had the highest emissions at 5000 million tonnes. It went up to 5900 in 2005 but then it went down to 4800 in 2020. China was 2200 in 1990 and it increased very much to 9800 in 2020. Now China is the highest country for emissions. 

Germany was 1000 in 1990 and it went down every year to 650 in 2020. India was 600 in 1990 and it increased to 2500 in 2020. 

Overall, China and India increased their emissions but Germany decreased. USA increased first and then decreased. China has the biggest change in the graph.`,

      keySentences: [
        {
          sentence: "Overall, China and India saw large increases in emissions over the period, while Germany's emissions fell steadily.",
          why: "This overview sentence contrasts two opposing trends using 'while', which is a key cohesive device. Mentioning specific countries rather than vague generalisations shows strong task achievement."
        },
        {
          sentence: "By 2020, China had become the largest emitter by far, reaching approximately 9,800 million tonnes, which is almost five times its 1990 level.",
          why: "The phrase 'almost five times its 1990 level' goes beyond simply reporting data — it makes a meaningful comparison across time. This kind of analytical observation is exactly what moves a response into the higher bands."
        },
        {
          sentence: "In contrast, Germany showed a consistent decrease throughout the whole period, dropping from 1,000 to around 650 million tonnes.",
          why: "'In contrast' is used correctly here to signal a change of direction in the data. Pairing the linking phrase with specific figures makes this sentence both cohesive and data-rich."
        },
      ],
      upgradeTips: [
        {
          label: "Vocabulary",
          band65example: "China's emissions climbed / rose",
          band75example: "China grew at an accelerating pace",
          tip: "'At an accelerating pace' describes not just the direction but the speed of change, which is more analytically precise and demonstrates a wider range of expression."
        },
        {
          label: "Sentence Structure",
          band65example: "The USA's emissions climbed to a peak of about 5,900 million tonnes in 2005 before falling gradually to 4,800 by 2020.",
          band75example: "The USA continued to rise, peaking at around 5,900 million tonnes in 2005, before embarking on a gradual decline to 4,800 million tonnes by 2020.",
          tip: "Using a participle clause ('peaking at...') and a more vivid phrase ('embarking on a gradual decline') creates more variety than a simple 'before + verb' structure."
        },
        {
          label: "Data Integration",
          band65example: "which is almost five times its 1990 level",
          band75example: "more than four times its 1990 level",
          tip: "Both approaches calculate relative growth rather than just citing raw numbers. The Band 7.5 version uses a slightly more precise calculation, showing closer attention to the data."
        },
        {
          label: "Cohesion",
          band65example: "In summary, China's dramatic rise is the most notable trend",
          band75example: "Overall, the most striking trend is China's dramatic and sustained rise, which transformed it from the second-largest emitter in 1990 to by far the largest by 2020.",
          tip: "The Band 7.5 overview uses a relative clause ('which transformed it...') to embed the comparison within the summary itself, making it more informative and less formulaic."
        },
      ],
      strategy: [
        { title: "Step 1: Identify Trends", text: "Look for the general direction of each line. Are they going up, down, or staying stable? Use words like 'steadily', 'dramatically', or 'gradually'." },
        { title: "Step 2: Compare Countries", text: "Don't just list data for one country at a time. Compare them! For example, note when China surpassed the USA or how Germany's trend was unique." },
        { title: "Step 3: Highlight Peaks", text: "Identify the highest and lowest points. The USA's peak in 2005 is a key feature that should be reported with specific data." },
        { title: "Step 4: Use Time Phrases", text: "Vary your time expressions: 'over the 30-year period', 'between 1990 and 2020', 'by the end of the decade', or 'throughout the period'." }
      ],
    },
  },

  {
    id: 3,
    type: "Pie Chart",
    title: "Household Expenditure",
    description:
      "The pie charts below show how an average family in the UK spent its income in 1970 and 2010.\n\nSummarize the information by selecting and reporting the main features and making comparisons where relevant.",
    chartData: {
      type: "pie",
      datasets: [
        {
          label: "1970",
          segments: [
            { label: "Housing", value: 25 },
            { label: "Food", value: 35 },
            { label: "Transport", value: 15 },
            { label: "Leisure", value: 10 },
            { label: "Other", value: 15 },
          ],
        },
        {
          label: "2010",
          segments: [
            { label: "Housing", value: 30 },
            { label: "Food", value: 20 },
            { label: "Transport", value: 22 },
            { label: "Leisure", value: 18 },
            { label: "Other", value: 10 },
          ],
        },
      ],
    },
    sampleAnswer: {
      band65: `The two pie charts show how an average UK family divided its income across five categories in 1970 and 2010.

Overall, the most significant change was the decrease in food spending and the increase in transport and leisure. Housing remained the largest single category in both years if we exclude food.

In 1970, food was by far the biggest expense, accounting for 35% of income. This fell considerably to 20% by 2010, a drop of 15 percentage points. Housing, on the other hand, increased slightly from 25% to 30%, making it the largest category in 2010.

Transport spending also grew noticeably, rising from 15% to 22% over the forty-year period. Similarly, leisure increased from 10% to 18%, which means it nearly doubled. The 'Other' category was the only one that decreased alongside food, falling from 15% to 10%.

In conclusion, UK families in 2010 spent a much smaller proportion of their income on food than in 1970, while spending on transport and leisure grew significantly, possibly reflecting rising living standards and greater disposable income.`,

      band75: `The two pie charts compare how a typical UK household allocated its income across five categories in 1970 and 2010, revealing considerable shifts in spending priorities over the four decades.

Overall, the most notable change was a substantial decline in food expenditure, which was offset by increased spending on housing, transport, and leisure. These shifts suggest a move away from essential spending towards more discretionary consumption.

In 1970, food dominated household budgets, consuming 35% of income — more than any other category. By 2010, this proportion had fallen sharply to just 20%, a reduction of 15 percentage points. Concurrently, housing grew from 25% to 30%, supplanting food as the largest single expense.

Transport and leisure both expanded considerably over the period. Transport climbed from 15% to 22%, while leisure spending nearly doubled, rising from 10% to 18%. Together, these two categories accounted for 40% of expenditure in 2010, compared to only 25% in 1970. In contrast, the 'Other' category contracted from 15% to 10%, mirroring the downward trend seen in food.

These changes collectively point to a household economy in which basic necessities commanded a diminishing share, while lifestyle-related spending gained prominence.`,

      band50: `The pie charts show how an average family in the UK spent their money in 1970 and 2010. There are five categories: Housing, Food, Transport, Leisure and Other. 

In 1970, Food was the most important at 35%. Housing was 25% and Transport was 15%. Other was also 15% and Leisure was the smallest at 10%. 

In 2010, the spending changed. Housing became the biggest at 30%. Food went down to 20%. Transport went up to 22% and Leisure also went up to 18%. Other went down to 10%. 

To summarize, families spent less on food in 2010 than 1970. They spent more on housing, transport and leisure. The spending on other things also decreased.`,

      keySentences: [
        {
          sentence: "Overall, the most significant change was the decrease in food spending and the increase in transport and leisure.",
          why: "This overview identifies the two key opposing trends rather than trying to describe every segment. A good overview for pie charts focuses on the most important changes, not every figure — this shows the writer can prioritise information."
        },
        {
          sentence: "This fell considerably to 20% by 2010, a drop of 15 percentage points.",
          why: "The phrase 'a drop of 15 percentage points' adds a calculated comparison after the raw figure. Note the correct use of 'percentage points' rather than 'percent' — this is an important distinction in academic writing that examiners notice."
        },
        {
          sentence: "Similarly, leisure increased from 10% to 18%, which means it nearly doubled.",
          why: "The clause 'which means it nearly doubled' transforms a simple statistic into an analytical observation. This shows the examiner that the writer is interpreting the data, not just copying numbers — a key skill for Band 6.5 and above."
        },
      ],
      upgradeTips: [
        {
          label: "Vocabulary",
          band65example: "food was by far the biggest expense",
          band75example: "food dominated household budgets, consuming 35% of income",
          tip: "'Dominated' is a stronger, more vivid verb than 'was the biggest', and 'consuming' adds a metaphorical quality that makes the writing more engaging and memorable."
        },
        {
          label: "Sentence Structure",
          band65example: "Transport spending also grew noticeably, rising from 15% to 22%.",
          band75example: "Together, these two categories accounted for 40% of expenditure in 2010, compared to only 25% in 1970.",
          tip: "The Band 7.5 answer combines two categories into one calculated comparison rather than describing them separately, showing a higher level of data synthesis."
        },
        {
          label: "Data Integration",
          band65example: "which means it nearly doubled",
          band75example: "Together, these two categories accounted for 40% of expenditure in 2010, compared to only 25% in 1970.",
          tip: "Rather than commenting on a single figure, the Band 7.5 response groups related data and calculates a combined total, demonstrating stronger analytical thinking."
        },
        {
          label: "Cohesion",
          band65example: "In conclusion, UK families in 2010 spent a much smaller proportion of their income on food",
          band75example: "These changes collectively point to a household economy in which basic necessities commanded a diminishing share, while lifestyle-related spending gained prominence.",
          tip: "The Band 7.5 conclusion interprets the overall pattern with analytical language ('point to', 'diminishing share', 'gained prominence') rather than simply restating the data, which is far more impressive."
        },
      ],
      strategy: [
        { title: "Step 1: Compare Proportions", text: "Pie charts are about parts of a whole. Use language like 'accounted for', 'represented', 'made up', or 'constituted' when reporting percentages." },
        { title: "Step 2: Contrast Changes", text: "Focus on how segments grew or shrank between the two charts. For example, note the 15 percentage point drop in food spending." },
        { title: "Step 3: Group Small Segments", text: "If there are many small segments, group them together in your description to avoid a repetitive list. Focus on the 'biggest' and 'smallest' changes." },
        { title: "Step 4: Analytical Overview", text: "Go beyond 'some went up, some went down'. Try to interpret the data—e.g., spending shifted from necessities (food) to lifestyle (leisure)." }
      ],
    },
  },
];

const PIE_COLORS = ["#4f8ef7", "#f7a94f", "#4fc97a", "#f74f6a", "#a94ff7"];

function BarChart({ data }: { data: any }) {
  const max = Math.max(...data.datasets.flatMap((d: any) => d.values));
  const colors = ["#4f8ef7", "#f7a94f"];
  return (
    <div style={{ padding: "12px 0" }}>
      <div style={{ display: "flex", gap: 16, marginBottom: 10 }}>
        {data.datasets.map((ds: any, i: number) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
            <div style={{ width: 12, height: 12, borderRadius: 2, background: colors[i] }} />
            <span style={{ color: "#64748b" }}>{ds.label}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 160 }}>
        {data.labels.map((label: string, li: number) => (
          <div key={li} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, height: "100%" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 3, width: "100%" }}>
              {data.datasets.map((ds: any, di: number) => (
                <div key={di} title={`${ds.label}: ${ds.values[li]}%`}
                  style={{ flex: 1, background: colors[di], borderRadius: "3px 3px 0 0", height: `${(ds.values[li] / max) * 100}%`, transition: "height 0.5s ease", cursor: "pointer" }} />
              ))}
            </div>
            <span style={{ fontSize: 10, color: "#64748b", textAlign: "center" }}>{label}</span>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", fontSize: 11, color: "#64748b", marginTop: 6 }}>Age Group</div>
    </div>
  );
}

function LineChart({ data }: { data: any }) {
  const allVals = data.datasets.flatMap((d: any) => d.values);
  const min = Math.min(...allVals) * 0.9;
  const max = Math.max(...allVals) * 1.05;
  const colors = ["#4f8ef7", "#f74f6a", "#4fc97a", "#f7a94f"];
  const W = 400, H = 160;
  const pad = { l: 40, r: 10, t: 10, b: 24 };
  const iW = W - pad.l - pad.r, iH = H - pad.t - pad.b;
  const xStep = iW / (data.labels.length - 1);
  const yScale = (v: number) => iH - ((v - min) / (max - min)) * iH;
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
        {data.datasets.map((ds: any, i: number) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11 }}>
            <div style={{ width: 20, height: 2, background: colors[i] }} />
            <span style={{ color: "#64748b" }}>{ds.label}</span>
          </div>
        ))}
      </div>
      <svg width={W} height={H} style={{ display: "block", maxWidth: "100%" }}>
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const y = pad.t + t * iH;
          const val = Math.round(max - t * (max - min));
          return (
            <g key={i}>
              <line x1={pad.l} x2={W - pad.r} y1={y} y2={y} stroke="#e2e8f0" strokeWidth={0.5} />
              <text x={pad.l - 4} y={y + 4} textAnchor="end" fontSize={9} fill="#64748b">{val}</text>
            </g>
          );
        })}
        {data.labels.map((lbl: string, i: number) => (
          <text key={i} x={pad.l + i * xStep} y={H - 4} textAnchor="middle" fontSize={9} fill="#64748b">{lbl}</text>
        ))}
        {data.datasets.map((ds: any, di: number) => {
          const pts = ds.values.map((v: number, i: number) => `${pad.l + i * xStep},${pad.t + yScale(v)}`).join(" ");
          return (
            <g key={di}>
              <polyline points={pts} fill="none" stroke={colors[di]} strokeWidth={2} />
              {ds.values.map((v: number, i: number) => (
                <circle key={i} cx={pad.l + i * xStep} cy={pad.t + yScale(v)} r={3} fill={colors[di]} />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function PieChart({ data }: { data: any }) {
  function renderPie(segments: any[], cx: number, cy: number, r: number) {
    let start = -Math.PI / 2;
    const total = segments.reduce((a, s) => a + s.value, 0);
    return segments.map((seg, i) => {
      const angle = (seg.value / total) * 2 * Math.PI;
      const end = start + angle;
      const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
      const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
      const large = angle > Math.PI ? 1 : 0;
      const path = `M${cx},${cy} L${x1},${y1} A${r},${r},0,${large},1,${x2},${y2} Z`;
      const midA = start + angle / 2;
      const lx = cx + r * 0.65 * Math.cos(midA), ly = cy + r * 0.65 * Math.sin(midA);
      start = end;
      return (
        <g key={i}>
          <path d={path} fill={PIE_COLORS[i]} stroke="#ffffff" strokeWidth={1} />
          <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontSize={9} fill="#fff" fontWeight="bold">{seg.value}%</text>
        </g>
      );
    });
  }
  return (
    <div>
      <svg width="100%" viewBox="0 0 340 170" style={{ display: "block" }}>
        {renderPie(data.datasets[0].segments, 85, 85, 70)}
        <text x={85} y={165} textAnchor="middle" fontSize={11} fill="#64748b">{data.datasets[0].label}</text>
        {renderPie(data.datasets[1].segments, 255, 85, 70)}
        <text x={255} y={165} textAnchor="middle" fontSize={11} fill="#64748b">{data.datasets[1].label}</text>
      </svg>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginTop: 4 }}>
        {data.datasets[0].segments.map((seg: any, i: number) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: PIE_COLORS[i] }} />
            <span style={{ color: "#64748b" }}>{seg.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderChart(task: any) {
  const { type } = task.chartData;
  if (type === "bar") return <BarChart data={task.chartData} />;
  if (type === "line") return <LineChart data={task.chartData} />;
  if (type === "pie") return <PieChart data={task.chartData} />;
}

const TIMER_TOTAL = 20 * 60;

export default function App() {
  const [phase, setPhase] = useState("select");
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [essay, setEssay] = useState("");
  const [activeTab, setActiveTab] = useState("band65");
  const [timeLeft, setTimeLeft] = useState(TIMER_TOTAL);
  const [timerActive, setTimerActive] = useState(false);
  const timerRef = useRef<any>(null);
  const wordCount = essay.trim() === "" ? 0 : essay.trim().split(/\s+/).length;

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) setTimerActive(false);
    return () => clearInterval(timerRef.current);
  }, [timerActive, timeLeft]);

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const startTask = (task: any) => {
    setSelectedTask(task);
    setEssay("");
    setTimeLeft(TIMER_TOTAL);
    setTimerActive(true);
    setPhase("write");
  };

  const viewSample = () => {
    setTimerActive(false);
    setActiveTab("band65");
    setPhase("sample");
  };

  const s: Record<string, React.CSSProperties> = {
    app: { minHeight: "100vh", background: "#f8fafc", color: "#1e293b", fontFamily: "'Inter', 'system-ui', sans-serif" },
    header: { background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)", borderBottom: "1px solid #e2e8f0", padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" },
    logo: { fontSize: 22, fontWeight: "bold", letterSpacing: "0.05em", color: "#f8fafc" },
    badge: { background: "#4f46e5", color: "#e0e7ff", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontFamily: "monospace", letterSpacing: "0.08em" },
    container: { maxWidth: 1000, margin: "0 auto", padding: "32px 20px" },
    card: { background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 24, marginBottom: 20, boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)" },
    taskCard: { background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 20, marginBottom: 16, cursor: "pointer", transition: "all 0.2s", boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)" },
    primaryBtn: { background: "linear-gradient(135deg, #4f46e5, #7c3aed)", color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontSize: 14, cursor: "pointer", fontWeight: "500", letterSpacing: "0.01em" },
    secondaryBtn: { background: "#fff", border: "1px solid #e2e8f0", color: "#64748b", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 13, fontWeight: "500" },
    greenBtn: { background: "linear-gradient(135deg, #059669, #047857)", color: "#fff", border: "none", borderRadius: 8, padding: "12px 28px", fontSize: 15, cursor: "pointer", fontWeight: "500" },
    textarea: { width: "100%", minHeight: 240, background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, color: "#1e293b", fontSize: 15, lineHeight: 1.7, padding: 16, resize: "vertical", outline: "none", boxSizing: "border-box" },
    timer: { fontFamily: "monospace", fontSize: 22, color: timeLeft < 120 ? "#ef4444" : timeLeft < 300 ? "#f59e0b" : "#10b981", letterSpacing: "0.1em", fontWeight: "bold" },
  };

  const TabBtn = ({ id, label, color }: { id: string, label: string, color?: string }) => (
    <button onClick={() => setActiveTab(id)} style={{
      padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13,
      fontFamily: "Georgia, serif", letterSpacing: "0.03em",
      background: activeTab === id ? (color || "#4f46e5") : "#f1f5f9",
      color: activeTab === id ? "#fff" : "#475569",
      transition: "all 0.2s",
    }}>{label}</button>
  );

  const sa = selectedTask?.sampleAnswer;

  return (
    <div style={s.app}>
      <div style={s.header}>
        <div style={s.logo}>IELTS Writing Task 1 Master</div>
        <div style={s.badge}>MODEL ANSWERS</div>
      </div>

      <div style={s.container}>

        {/* TASK SELECTION */}
        {phase === "select" && (
          <>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 26, fontWeight: "bold", color: "#1e293b", marginBottom: 8 }}>Choose Your Task</h2>
              <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.6 }}>
                Select a chart to practise. Try writing your own response first, then view a{" "}
                <strong style={{ color: "#2563eb" }}>Band 6.5 model answer</strong> with annotated key sentences and tips to reach{" "}
                <strong style={{ color: "#059669" }}>Band 7.5</strong>.
              </p>
            </div>
            {TASKS.map((task) => (
              <div key={task.id} style={s.taskCard}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#4f46e5"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 6px -1px rgb(0 0 0 / 0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 1px 2px 0 rgb(0 0 0 / 0.05)"; }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ background: "#e0e7ff", color: "#4338ca", border: "1px solid #c7d2fe", borderRadius: 6, padding: "2px 10px", fontSize: 11, letterSpacing: "0.06em" }}>{task.type}</span>
                    <h3 style={{ fontSize: 17, color: "#1e293b", margin: "8px 0 6px" }}>{task.title}</h3>
                    <p style={{ color: "#1e293b", fontSize: 15, lineHeight: 1.6, whiteSpace: "pre-wrap", fontWeight: "600" }}>{task.description}</p>
                  </div>
                  <button style={s.primaryBtn} onClick={() => startTask(task)}>Start Task →</button>
                </div>
              </div>
            ))}
          </>
        )}

        {/* WRITING PHASE */}
        {phase === "write" && selectedTask && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <div>
                <span style={{ fontSize: 12, color: "#64748b", letterSpacing: "0.06em" }}>TASK 1 — {selectedTask.type.toUpperCase()}</span>
                <h2 style={{ fontSize: 20, color: "#1e293b", marginTop: 4 }}>{selectedTask.title}</h2>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={s.timer}>{formatTime(timeLeft)}</div>
                <div style={{ fontSize: 11, color: "#475569" }}>remaining</div>
              </div>
            </div>

            <div style={s.card}>
              <p style={{ color: "#1e293b", fontSize: 17, lineHeight: 1.7, marginBottom: 20, whiteSpace: "pre-wrap", fontWeight: "bold" }}>{selectedTask.description}</p>
              <div style={{ background: "#f1f5f9", borderRadius: 8, padding: 16, border: "1px solid #e2e8f0" }}>
                {renderChart(selectedTask)}
              </div>
            </div>

            <div style={{ ...s.card, padding: 0, overflow: "hidden" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "#475569", letterSpacing: "0.05em" }}>YOUR RESPONSE <span style={{ color: "#94a3b8" }}>(optional)</span></span>
                <span style={{ fontSize: 13, color: wordCount >= 150 ? "#059669" : "#64748b" }}>{wordCount} / 150+ words</span>
              </div>
              <textarea style={s.textarea} placeholder="Try writing your own response first, then view the model answer below..." value={essay} onChange={(e) => setEssay(e.target.value)} />
              <div style={{ padding: "12px 16px", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <button onClick={() => setPhase("select")} style={s.secondaryBtn}>← Back</button>
                <button style={s.greenBtn} onClick={viewSample}>View Model Answer →</button>
              </div>
            </div>
          </>
        )}

        {/* SAMPLE ANSWER PHASE */}
        {phase === "sample" && selectedTask && sa && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
              <div>
                <span style={{ fontSize: 12, color: "#64748b", letterSpacing: "0.06em" }}>MODEL ANSWER — {selectedTask.type.toUpperCase()}</span>
                <h2 style={{ fontSize: 20, color: "#1e293b", marginTop: 4 }}>{selectedTask.title}</h2>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setPhase("write")} style={s.secondaryBtn}>← Back</button>
                <button onClick={() => setPhase("select")} style={s.primaryBtn}>Try Another Task</button>
              </div>
            </div>

            {/* CHART VIEW IN SAMPLE PHASE */}
            <div style={{ ...s.card, marginBottom: 24 }}>
              <p style={{ color: "#1e293b", fontSize: 16, lineHeight: 1.6, marginBottom: 16, whiteSpace: "pre-wrap", fontWeight: "bold" }}>{selectedTask.description}</p>
              <div style={{ background: "#f1f5f9", borderRadius: 8, padding: 16, border: "1px solid #e2e8f0", maxWidth: 600, margin: "0 auto" }}>
                {renderChart(selectedTask)}
              </div>
            </div>

            {/* Tab Navigation */}
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              <TabBtn id="band50" label="📄 Band 5.0 Answer" color="#475569" />
              <TabBtn id="band65" label="📄 Band 6.5 Answer" color="#1d4ed8" />
              <TabBtn id="band75" label="⭐ Band 7.5 Upgrade" color="#059669" />
              <TabBtn id="sentences" label="🔍 Key Sentences" color="#b45309" />
              <TabBtn id="tips" label="🚀 How to Upgrade" color="#7c3aed" />
              <TabBtn id="strategy" label="💡 Strategy Tips" color="#0891b2" />
            </div>

            {/* Comparison View */}
            {["band50", "band65", "band75"].includes(activeTab) && (
              <div style={{ display: "grid", gridTemplateColumns: essay.trim().length > 20 ? "1fr 1fr" : "1fr", gap: 20, marginBottom: 20 }}>
                {essay.trim().length > 20 && (
                  <div style={s.card}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                      <span style={{ background: "#f1f5f9", color: "#475569", border: "1px solid #e2e8f0", borderRadius: 6, padding: "3px 12px", fontSize: 12, letterSpacing: "0.06em" }}>YOUR ANSWER</span>
                      <span style={{ color: "#64748b", fontSize: 13 }}>{wordCount} words</span>
                    </div>
                    <p style={{ color: "#334155", fontSize: 15, lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{essay}</p>
                  </div>
                )}
                
                <div style={s.card}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                    <span style={{ 
                      background: activeTab === "band50" ? "#f1f5f9" : activeTab === "band65" ? "#eff6ff" : "#ecfdf5", 
                      color: activeTab === "band50" ? "#475569" : activeTab === "band65" ? "#1d4ed8" : "#059669", 
                      border: `1px solid ${activeTab === "band50" ? "#e2e8f0" : activeTab === "band65" ? "#bfdbfe" : "#a7f3d0"}`, 
                      borderRadius: 6, padding: "3px 12px", fontSize: 12, letterSpacing: "0.06em" 
                    }}>
                      {activeTab === "band50" ? "BAND 5.0" : activeTab === "band65" ? "BAND 6.5" : "BAND 7.5"}
                    </span>
                    <span style={{ color: "#64748b", fontSize: 13 }}>
                      {activeTab === "band50" ? "Limited — repetitive and simple" : activeTab === "band65" ? "Competent — clear and accurate" : "Impressive — precise and analytical"}
                    </span>
                  </div>
                  <p style={{ color: "#334155", fontSize: 15, lineHeight: 1.9, whiteSpace: "pre-wrap" }}>
                    {activeTab === "band50" ? sa.band50 : activeTab === "band65" ? sa.band65 : sa.band75}
                  </p>
                  <div style={{ 
                    marginTop: 16, padding: "12px 16px", background: "#f8fafc", borderRadius: 8, 
                    borderLeft: `3px solid ${activeTab === "band50" ? "#475569" : activeTab === "band65" ? "#4f8ef7" : "#34d399"}` 
                  }}>
                    <p style={{ color: "#475569", fontSize: 13, margin: 0 }}>
                      {activeTab === "band50" ? (
                        <>💡 <strong style={{ color: "#1e293b" }}>What makes this Band 5.0?</strong> It lists data point-by-point without much grouping. Vocabulary is repetitive and sentence structures are very simple.</>
                      ) : activeTab === "band65" ? (
                        <>💡 <strong style={{ color: "#1e293b" }}>What makes this Band 6.5?</strong> It covers the main trends, includes an overview, and uses a range of linking words accurately.</>
                      ) : (
                        <>⭐ <strong style={{ color: "#1e293b" }}>What makes this Band 7.5?</strong> More precise vocabulary, varied sentence structures, and analytical observations that go beyond describing numbers.</>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* BAND 6.5 (OLD VIEW - REMOVED IN FAVOR OF COMPARISON VIEW) */}
            {/* BAND 7.5 (OLD VIEW - REMOVED IN FAVOR OF COMPARISON VIEW) */}


            {/* KEY SENTENCES */}
            {activeTab === "sentences" && (
              <div>
                <div style={{ ...s.card, marginBottom: 12, padding: "14px 20px" }}>
                  <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>These sentences from the Band 6.5 answer demonstrate key IELTS writing skills. Study them carefully — they are the building blocks of a competent response.</p>
                </div>
                {sa.keySentences.map((item: any, i: number) => (
                  <div key={i} style={{ ...s.card, marginBottom: 14 }}>
                    <div style={{ background: "#f8fafc", borderRadius: 8, padding: "12px 16px", borderLeft: "3px solid #f59e0b", marginBottom: 12 }}>
                      <p style={{ color: "#1e293b", fontSize: 14, lineHeight: 1.8, margin: 0, fontStyle: "italic" }}>"{item.sentence}"</p>
                    </div>
                    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ fontSize: 18, flexShrink: 0 }}>✅</span>
                      <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{item.why}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* UPGRADE TIPS */}
            {activeTab === "tips" && (
              <div>
                <div style={{ ...s.card, marginBottom: 12, padding: "14px 20px" }}>
                  <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>See exactly how the Band 6.5 answer was upgraded to Band 7.5 — with side-by-side comparisons across four key areas.</p>
                </div>
                {sa.upgradeTips.map((tip: any, i: number) => (
                  <div key={i} style={{ ...s.card, marginBottom: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                      <span style={{ background: "#ede9fe", color: "#6d28d9", border: "1px solid #ddd6fe", borderRadius: 6, padding: "2px 10px", fontSize: 11, letterSpacing: "0.06em" }}>{tip.label}</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                      <div style={{ background: "#f8fafc", borderRadius: 8, padding: "10px 14px", borderTop: "2px solid #3b82f6" }}>
                        <div style={{ fontSize: 10, color: "#3b82f6", letterSpacing: "0.08em", marginBottom: 6 }}>BAND 6.5</div>
                        <p style={{ color: "#475569", fontSize: 13, margin: 0, fontStyle: "italic" }}>"{tip.band65example}"</p>
                      </div>
                      <div style={{ background: "#f8fafc", borderRadius: 8, padding: "10px 14px", borderTop: "2px solid #10b981" }}>
                        <div style={{ fontSize: 10, color: "#10b981", letterSpacing: "0.08em", marginBottom: 6 }}>BAND 7.5</div>
                        <p style={{ color: "#1e293b", fontSize: 13, margin: 0, fontStyle: "italic" }}>"{tip.band75example}"</p>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 14px", background: "#f1f5f9", borderRadius: 8 }}>
                      <span style={{ fontSize: 16, flexShrink: 0 }}>🚀</span>
                      <p style={{ color: "#475569", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{tip.tip}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* STRATEGY TIPS */}
            {activeTab === "strategy" && (
              <div>
                <div style={{ ...s.card, marginBottom: 12, padding: "14px 20px" }}>
                  <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>Mastering Task 1 requires a clear approach. Follow these four steps to ensure you meet the examiner's criteria for Task Achievement and Coherence.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {sa.strategy.map((step: any, i: number) => (
                    <div key={i} style={{ ...s.card, display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ background: "#ecfeff", color: "#0891b2", border: "1px solid #cffafe", borderRadius: "50%", width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: "bold" }}>{i + 1}</span>
                        <h4 style={{ fontSize: 15, color: "#1e293b", margin: 0 }}>{step.title}</h4>
                      </div>
                      <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{step.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
