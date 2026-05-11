// const ResultGraph = ({
//   total = 0,
//   Pending = 0,
//   complete = 0,
//   inProgress = 0,
// }) => {
//   if (total === 0) {
//     <div>No Data</div>;
//   }
//   const radius = 60;
//   const circumference = 2 * Math.PI * radius;

//   const completePercent = total > 0 ? complete / total : 0;
//   const pendingPercent = total > 0 ? Pending / total : 0;
//   const inProgressPercent = total > 0 ? inProgress / total : 0;

//   const completeLength = completePercent * circumference;
//   const pendingLength = pendingPercent * circumference;
//   const inProgressLength = inProgressPercent * circumference;

//   return (
//     <div style={{ width: "200px", margin: "0 auto ", textAlign: "center" }}>
//       <svg width="140" height="140" viewBox="0 0 140 140">
//         {/* background arc */}
//         <circle
//           cx="70"
//           cy="70"
//           r={radius}
//           stroke="#eee"
//           strokeWidth="12"
//           fill="none"
//           strokeDasharray={circumference}
//           strokeDashoffset="0"
//         />

//         {/* complete arc  */}
//         <circle
//           cx="70"
//           cy="70"
//           r={radius}
//           stroke="#007f5f"
//           strokeWidth="12"
//           strokeDasharray={`${completeLength} ${circumference}`}
//           strokeDashoffset={circumference * 0.25}
//           strokeLinecap="round"
//           transform="-90 70 70"
//         />

//         {/* pending arc */}
//         {Pending > 0 && (
//           <circle
//             cx="70"
//             cy="70"
//             r={radius}
//             stroke="url(#pendingPattern)"
//             strokeWidth="12"
//             fill="none"
//             strokeDasharray={`${pendingLength} ${circumference}`}
//             strokeLinecap="round"
//             strokeDashoffset={pendingLength * 0.25 + completeLength}
//             transform="rotate(-90 70 70)"
//           />
//         )}

//         {/* inProgress Arc */}
//         {inProgress > 0 && (
//           <circle
//             cx="70"
//             cy="70"
//             r={radius}
//             stroke="#eee"
//             strokeWidth="12"
//             strokeDasharray={`${inProgressLength} ${circumference}`}
//             strokeLinecap="round"
//             strokeDashoffset={inProgressLength * 0.25 + completeLength}
//             transform="rotate(-90 70 70)"
//           />
//         )}

//         <defs>
//           <pattern
//             id="pendingPattern"
//             patternUnits="userSpaceOnUse"
//             width="4"
//             height="4"
//           >
//             <path d="M0 , 0 L4,4" stroke="ccc" strokeWidth="1"></path>
//           </pattern>
//         </defs>
//       </svg>
//       <div style={{ marginTop: "10px", fontSize: "24px", fontWeight: "bold" }}>
//         {total > 0 ? Math.round((complete / total) * 100) : 0} %
//       </div>

//       <div style={{ fontSize: "12px", color: "#444" }}>Project Ended</div>

//       <div style={{ marginTop: "1rem", fontSize: "12px" }}>
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "6px",
//             justifyContent: "center",
//           }}
//         >
//           <span
//             style={{
//               width: "10px",
//               width: "10px",
//               backgroundColor: "#007f5f",
//             }}
//           >
//             ●
//           </span>
//           Completed
//         </div>
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             gap: "6px",
//           }}
//         >
//           <span
//             style={{
//               width: "10px",
//               height: "10px",
//               backgroundColor: "#004b23",
//             }}
//           >
//             ●
//           </span>
//           In Progress
//         </div>

//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "6px",
//             justifyContent: "center",
//           }}
//         >
//           <span
//             style={{
//               width: "10px",
//               height: "10px",
//               backgroundImage: `repeating-linear-gradient(45deg, #ccc, #ccc 2px, transparent 2px, transparent 4px)`,
//             }}
//           />
//           Pending
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ResultGraph;
const HalfGraph = ({
  total = 0,
  inProgress = 0,
  pending = 0,
  complete = 0,
}) => {
  const radius = 60;
  //   const circumference = Math.PI * radius;

  //   const minVisibleLength =  4

  //   const totalLength = complete + inProgress + pending;
  //   const normalize = totalLength > 0 ? Math.min(1 , total/totalLength) : 0

  //   const completePercent = totalLength > 0 ? complete / totalLength : 0;
  //   const inProgressPercent = totalLength > 0 ? inProgress / totalLength : 0;
  //   const pendingPercent = totalLength > 0 ? pending / totalLength : 0;

  //   const rawCompleteLength = completePercent * circumference;
  //   const rawInProgressLength = inProgressPercent * circumference;
  //   const rawPendingLength = pendingPercent * circumference;

  //   const completeLength = complete > 0 && rawCompleteLength < minVisibleLength
  //   ?minVisibleLength
  //   :rawCompleteLength

  //   const inProgressLength = inProgress > 0 && rawInProgressLength < minVisibleLength
  //   ?minVisibleLength
  //   :rawInProgressLength

  //    const pendingLength = pending > 0 && rawPendingLength < minVisibleLength
  //    ?minVisibleLength
  //    :rawPendingLength

  //   console.log({
  //   complete,
  //   inProgress,
  //   pending,
  //   completeLength,
  //   inProgressLength,
  //   pendingLength,
  //   completePercent,
  //   inProgressPercent,
  //   pendingPercent,
  // });
  const centerX = 70;
  const centerY = 70;
  const totalAngle = 180;

  const totalLength = complete + inProgress + pending || 1;
  const completePercent = totalLength > 0 ? complete / totalLength : 0;
  const inProgressPercent = totalLength > 0 ? inProgress / totalLength : 0;
  const pendingPercent = totalLength > 0 ? pending / totalLength : 0;


  const completeAngle = +(completePercent * totalAngle).toFixed(2);
  const inProgressAngle = +(inProgressPercent * totalAngle).toFixed(2);
  const pendingAngle = +(pendingPercent * totalAngle).toFixed(2);

  function polarToCartesian(cx, cy, r, angleInDegrees) {
    const angleInRadians = (angleInDegrees * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(angleInRadians),
      y: cy + r * Math.sin(angleInRadians),
    };
  }

  function describeArc(x, y, radius, startAngle, endAngle) {

     if(
      [x,y,radius,startAngle,endAngle].some(
        (v) => typeof v !== 'number' || isNaN(v)
      )
     ){
      console.error("Invalid input" , {x, y, radius, startAngle, endAngle} )
      return;

     }

  
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
    return [
      "M",
      start.x.toFixed(2),
      start.y.toFixed(2),
      "A",
      radius,
      radius,
      0,
      largeArcFlag,
      0,
      end.x.toFixed(2),
      end.y.toFixed(2),
    ].join(" ");
    console.log("describeArc", { startAngle, endAngle });

  }
    let currentStart = 180;
    const paths = [];

  if (complete > 0) {
    const endAngle = currentStart + completeAngle;
    paths.push(
      <path
        key="complete"
        d={describeArc(centerX, centerY, radius, currentStart, endAngle)}
        stroke="#007f5f"
        strokeWidth="23"
        fill="none"
        strokeLinecap="round"
      />
    );
    currentStart = endAngle;
  }

  if (inProgress > 0) {
    const endAngle = currentStart + inProgressAngle;
    paths.push(
      <path
        key="inProgress"
        d={describeArc(centerX, centerY, radius, currentStart, endAngle)}
        stroke="#ffc107"
        strokeWidth="23"
        fill="none"
        strokeLinecap="round"
      />
    );
    currentStart = endAngle;
  }
  
  if (pending > 0) {
    const endAngle = currentStart + pendingAngle
    paths.push(
      <path 
      key='pending'
      d={describeArc(centerX , centerY , radius , currentStart , endAngle)}
      stroke="#ff5733"
      strokeWidth='23'
      fill="none"
      strokeLinecap="round"
      />
    )
    currentStart = endAngle
  }

  console.log({
  complete,
  inProgress,
  pending,
  completeAngle,
  inProgressAngle,
});

const hasData = complete + inProgress + pending > 0
  return (
    <div id="graph-media" style={{ width: "200px", textAlign: "center", margin: "0 auto" , display:'flex' , flexDirection:'column' , alignItems:'center' , gap:'5px' }}>
      {hasData && (
      <svg width="140" height="80" viewBox="0 0 140 35">
        {paths}
        {/* Pending semi circle */}
        {/* complete semi circle */}
        {/* <path
          d="M 10 70 A 60 60 0 0 1 130 70"
          stroke="#007f5f"
          strokeWidth="20"
          strokeDasharray={`${completeLength} ${circumference}`}
          strokeDashoffset={0}
          fill="none"
          strokeLinecap='butt'
        /> */}

        {/* InProgress semi circle */}
        {/* {inProgress > 0 && (
          <path
            d="M 10 70 A 60 60 0 0 1 130 70"
            stroke="#fbff00ff"
            strokeWidth='20'
            strokeDasharray={`${inProgressLength} ${circumference}`}
            strokeDashoffset={completeLength}
            fill="none"
            strokeLinecap="butt"
          />
        )} */}

        {/* {pending > 0 && ( 
          <path
            d="M 10 70 A 60 60 0 0 1 130 70"
            stroke="#ccc"
            strokeWidth='20'
            strokeDasharray={`${pendingLength}  ${circumference}`}
            strokeDashoffset={completeLength + inProgressLength}
            fill="none"
            strokeLinecap="butt"
          />
         )} 
   */}
        {/*Pattern defination or pending  */}
        {/* <defs>
          <pattern
            id="pendingPattern"
            patternUnits="userSpaceOnUse"
            width='20'
            height='20'
            patternTransform='rotate(45)'
          >
            <path d='M0,0 L4,4'  stroke="#ccc" strokeWidth='1'/>
          </pattern>
        </defs> */}
      </svg>
      )}

      {/* showing Percentage */}

      <div style={{ marginTop: "0.5rem" }}>
        <div id="graph-heading" style={{ fontSize: "28px", fontWeight: "bold" }}>
          {Math.round(completePercent * 100)} %
        </div>
        <div style={{ fontSize: "12px", color: "#666" }}>Project Ended</div>
      </div>

      {/* Legends */}
      <ul style={{ fontSize: "12px", marginTop: "1rem", textAlign:'center' }}>
        <li
          style={{
            display: "flex",
            aligni: "center",
            gap: "6px",
          }}
        >
          <span
            style={{
              width: "10px",
              height: "10px",
              backgroundColor: "#007f5f",
              borderRadius: "50%",
              display: "inline-block",
            }}
          ></span>
          Completed
        </li>

        <li
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span
            style={{
              width: "10px",
              height: "10px",
              backgroundColor: "#ffc107",
              borderRadius: "50%",
            }}
          ></span>
          InProgress
        </li>

        <li
          style={{
            display: "flex",
            gap: "6px",
            alignItems: "center",
          }}
        >
          <span
            style={{
              width: "10px",
              height: "10px",
              backgroundColor:'#ff5733',
              borderRadius:'50%'
            }}
          ></span>
          Pending
        </li>
      </ul>
    </div>
  );
};

export default HalfGraph;
