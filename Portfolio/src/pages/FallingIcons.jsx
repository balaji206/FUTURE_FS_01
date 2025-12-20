import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";

const FallingIcons = ({ icons, trigger = "auto", gravity = 0.5, mouseConstraintStiffness = 0.2 }) => {
  const containerRef = useRef(null);
  const canvasContainerRef = useRef(null);
  const [effectStarted, setEffectStarted] = useState(false);

  useEffect(() => {
    if (trigger === "auto") {
      setEffectStarted(true);
    }
  }, [trigger]);

  useEffect(() => {
    if (!effectStarted) return;

    const { Engine, Render, World, Bodies, Runner, Mouse, MouseConstraint } = Matter;

    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();
    const width = containerRect.width;
    const height = containerRect.height;

    if (width <= 0 || height <= 0) return;

    // 1. Setup Engine
    const engine = Engine.create();
    engine.world.gravity.y = gravity;

    const render = Render.create({
      element: canvasContainerRef.current,
      engine,
      options: {
        width,
        height,
        background: "transparent",
        wireframes: false,
      },
    });

    // 2. Create Boundaries
    // We make walls very thick (200px) to prevent "tunneling" (objects moving too fast through walls)
    const wallThickness = 200; 
    const wallOptions = { 
        isStatic: true, 
        render: { visible: false },
        friction: 0,
        restitution: 0.5 // Walls are slightly bouncy
    };

    const floor = Bodies.rectangle(width / 2, height + wallThickness / 2, width, wallThickness, wallOptions);
    const leftWall = Bodies.rectangle(0 - wallThickness / 2, height / 2, wallThickness, height * 2, wallOptions);
    const rightWall = Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 2, wallOptions);
    
    // 🚀 FIXED CEILING: Positioned so the bottom edge is exactly at y=0
    // Center y = -100, Height = 200 -> Bottom edge = 0
    const ceiling = Bodies.rectangle(width / 2, -wallThickness / 2, width, wallThickness, wallOptions);

    // 3. Create Icons
    const iconElements = container.querySelectorAll(".falling-icon");
    const iconBodies = Array.from(iconElements).map((elem) => {
      // Spawn inside the visible area (y: 50 to 150) to ensure they don't start stuck in the ceiling
      const x = Math.random() * (width - 100) + 50;
      const y = Math.random() * (height / 4) + 50; 

      const body = Bodies.circle(x, y, 25, { 
        restitution: 0.6, // Bounciness
        friction: 0.001,
        frictionAir: 0.02,
        density: 0.05, // Slight weight adjustment
        render: { visible: false },
      });

      return { elem, body };
    });

    // 4. Mouse Interaction
    const mouse = Mouse.create(container);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: mouseConstraintStiffness,
        render: { visible: false },
      },
    });
    render.mouse = mouse;

    World.add(engine.world, [floor, leftWall, rightWall, ceiling, mouseConstraint, ...iconBodies.map((ib) => ib.body)]);

    const runner = Runner.create();
    Runner.run(runner, engine);
    Render.run(render);

    // 5. Sync Loop with Safety Check
    const updateLoop = () => {
      iconBodies.forEach(({ body, elem }) => {
        let { x, y } = body.position;
        const angle = body.angle;

        // 🚀 SAFETY CHECK: If icon goes above the ceiling (y < -30), force it back down
        // This handles cases where the mouse drags it through the wall
        if (y < -30) {
            Matter.Body.setPosition(body, { x: x, y: 50 });
            Matter.Body.setVelocity(body, { x: 0, y: 0 }); // Kill momentum
        }
        // Safety check for sides
        if (x < -30) Matter.Body.setPosition(body, { x: 50, y: y });
        if (x > width + 30) Matter.Body.setPosition(body, { x: width - 50, y: y });

        elem.style.transform = `translate(${x - 25}px, ${y - 25}px) rotate(${angle}rad)`;
        elem.style.opacity = "1"; 
      });
      requestAnimationFrame(updateLoop);
    };
    updateLoop();

    return () => {
      Render.stop(render);
      Runner.stop(runner);
      World.clear(engine.world);
      Engine.clear(engine);
    };
  }, [effectStarted, gravity, mouseConstraintStiffness]);

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden cursor-pointer touch-none">
      {icons.map((icon, index) => (
        <div
          key={index}
          className="falling-icon absolute top-0 left-0 w-[50px] h-[50px] flex items-center justify-center select-none pointer-events-none z-20 opacity-0"
        >
          {icon}
        </div>
      ))}
      <div ref={canvasContainerRef} className="absolute inset-0 z-10" />
    </div>
  );
};

export default FallingIcons;