const w = 900;
const h = 500;
const padding = 50;

const { 
  select, 
  range, 
  scaleTime, 
  max, 
  min, 
  scaleLinear, 
  axisBottom,
  axisLeft,
  axisRight,
  axisTop
 } = d3;

const svg = select("#chart-container")
  .append('svg')
  .attr('width', w)
  .attr('height', h);

fetch('https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json')
 .then(response => response.json())
 .then(jsonData => {
    const dataset = jsonData.data;

    //x scale
    const xScale = scaleTime()
      .domain([
        min(dataset, d => new Date(d[0])),
        max(dataset, d => new Date(d[0]))
      ])
      .range([padding, w - padding]);

    //y scale
    const yScale = scaleLinear()
      .domain([0, max(dataset, d => d[1])])
      .range([h - padding, padding]);

      //draw axes
    const xAxis = axisBottom(xScale);
    const yAxis = axisLeft(yScale);

    svg
      .append('g')
      .attr('id', 'x-axis')
      .attr('transform', `translate(0, ${h - padding})`)
      .call(xAxis);

    svg
      .append('g')
      .attr('id', 'y-axis')
      .attr('transform', `translate(${padding}, 0)`)
      .call(yAxis);

    svg
      .selectAll('.bar')
      .data(dataset)
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', d => xScale(new Date(d[0])))
      .attr('y', h - padding)  //start from bottom for anime
      .attr('width', (w - 2 * padding) / dataset.length)
      .attr('height', 0) // starts from height 0
      .attr('data-date', d => d[0])
      .attr('data-gdp', d => d[1])
      .transition()
      .duration(800)
      .attr('y', d => yScale(d[1]))
      .attr('height', d => h - padding - yScale(d[1]));

    // Create tooltip div
    const tooltip = select('body')
      .append('div')
      .attr('id', 'tooltip')
      .style('opacity', 0)

    svg
      .selectAll('.bar')
      .on('mouseover', (event, d) => {
        tooltip.style('opacity', 1)
          .html(`${d[0]}<br>$${d[1]} Billion`)
          .attr('data-date', d[0])
          .style('left', (event.pageX + 10) + 'px')
          .style('top', (event.pageY - 28) + 'px');
      })
      .on('mouseout', () => {
        tooltip.style('opacity', 0)
      });



 })
  

  
 