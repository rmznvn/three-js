# Formula cheat sheet

[Handbook](README.md) · [Topic index](../TOPICS.md)

| Chapter | Formula | Worked example |
|---|---|---|
| [01](01-trigonometry/README.md) | $x=r\cos\theta,z=r\sin\theta$ | radius 4, angle 60° → x=2, z≈3.464 |
| [02 Vectors, distances and directions](02-vectors/README.md) | $d=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2},\quad \hat{v}=v/\\vert v\\vert $ | A=(1,0,2), B=(4,0,6): B−A=(3,0,4), length 5 and unit direction (0.6,0,0.8). |
| [03 Interpolation and smooth movement](03-interpolation/README.md) | $L(a,b,t)=a+(b-a)t,\quad \alpha=1-e^{-\lambda\Delta t}$ | From 2 to 10 at t=.25 gives 4. With λ=5 and Δt=.1, α≈.393; the remaining distance is multiplied by .607. |
| [04 Coordinate systems and transformations](04-coordinate-systems/README.md) | $p_{world}=M_{parent}M_{local}p,\quad M=TRS$ | Translate a parent 3 units on X; a child at X=2 becomes X=5 (without rotation or scale). Rotate the parent 90° around Y; the child's offset now points along −Z. |
| [05 Advanced animation mathematics](05-animation-math/README.md) | $y=b+A\sin(2\pi ft+\phi),\quad v=2\pi fA\cos(2\pi ft+\phi),\quad a=-(2\pi f)^2(y-b)$ | A=.5 and f=2 Hz give period .5s and maximum speed 2π≈6.28 units/s. For x=sin(3t), z=sin(2t), the Lissajous curve repeats every 2π seconds. |
| [06 Geometry and procedural mathematics](06-geometry/README.md) | $p(u,v)=( (R+r\cos v)\cos u,\ r\sin v,\ (R+r\cos v)\sin u )$ | R=3, r=1, u=0, v=0 gives (4,0,0); v=π gives (2,0,0). Each grid cell becomes two triangles. |
| [07 Particle systems and spatial distributions](07-particles/README.md) | $r=R\sqrt{u},\quad \phi=2\pi v,\quad y=R(2u-1)$ | For a disk of radius 4, u=.25 gives r=2. Half the points should lie inside radius R/√2, not R/2. |
| [08 Velocity, acceleration and motion simulation](08-motion/README.md) | $v_{n+1}=v_n+a\Delta t,\quad x_{n+1}=x_n+v_{n+1}\Delta t$ | Starting at rest, a=−9.82 and Δt=.1 gives v=−.982 and Δy=−.0982 in one semi-implicit step. Analytic displacement over that interval is −.0491. |
| [09 Dot products, cross products, normals and reflections](09-vector-products/README.md) | $a\cdot b=\\vert a\\vert \\vert b\\vert \cos\theta,\quad r=v-2(v\cdot n)n$ | v=(1,−1,0), n=(0,1,0) gives dot=−1; reflection=(1,1,0). For perpendicular unit vectors dot=0. |
| [10 Coordinate systems and transformation hierarchies](10-transform-hierarchies/README.md) | $p_{local}=M_{world}^{-1}p_{world}$ | Parent position (5,0,0) and world target (7,0,0) yield local target (2,0,0) with no rotation or scale. |
| [11 Euler angles, quaternions and orientation](11-quaternions/README.md) | $q=(n_x\sin(\theta/2),n_y\sin(\theta/2),n_z\sin(\theta/2),\cos(\theta/2))$ | A 90° rotation around Y is (0,√.5,0,√.5); quaternion magnitude is 1. |
| [12 Curves, splines and path-following mathematics](12-curves/README.md) | $B(t)=(1-t)^2P_0+2t(1-t)P_1+t^2P_2$ | With P0=(0,0), P1=(2,4), P2=(4,0), t=.5 yields (2,2). The tangent determines the direction of travel. |
| [13 Spatial grids and procedural patterns](13-spatial-patterns/README.md) | $row=\lfloor i/C\rfloor,\quad col=i\bmod C$ | For six columns, index 17 is row 2, column 5. A centered X coordinate is (5−2.5)×spacing. |
| [14 Raycasting, projection and spatial intersections](14-raycasting/README.md) | $R(t)=o+td,\quad t\ge0;\quad x_{NDC}=2(x-left)/width-1$ | Canvas at left=100, width=800; pointer x=500 maps to NDC x=0. For y, invert the screen direction. |
| [15 Bounding volumes, collision detection and spatial constraints](15-collision/README.md) | $\\vert a-b\\vert ^2\le(r_a+r_b)^2,\quad penetration=r_a+r_b-d$ | Centers 5 units apart with radii 2 and 3.5 overlap by .5. Compare 25 with 30.25 to avoid sqrt for detection. |
| [16 Forces, impulses, torque and rotational dynamics](16-forces-impulses/README.md) | $F=ma,\quad J=\Delta p=m\Delta v,\quad \tau=r\times F,\quad \Delta L=r\times J$ | A 6 N·s impulse on a 2 kg body gives Δv=3 m/s. Applied .5m perpendicular to its center, it also produces 3 kg·m²/s angular impulse. If the principal inertia is .4 kg·m², Δω=7.5 rad/s about that axis. |
| [17 Springs, oscillations and damping](17-springs-damping/README.md) | $F=-kx-cv,\quad \omega_n=\sqrt{k/m},\quad \zeta=c/(2\sqrt{km})$ | For mass 2kg and stiffness 18 N/m, natural frequency is 3 rad/s. Critical damping c=12 N·s/m; c=6 yields ζ=.5 (underdamped). |
| [18 Imported models and spatial fitting](18-model-normalization/README.md) | $S=P_{max}-P_{min},\quad s=L/\max(W,H,D),\quad d=r/\sin(\alpha)$ | Size (6,4,4), target 3 gives s=.5; radius 2, limiting half-FOV 25° gives distance 4.73 before margin. |
| [19 Advanced spatial picking](19-advanced-spatial-picking/README.md) | $t=N\cdot(Q-O)/(N\cdot D),\quad x_s=s\operatorname{round}(x/s)$ | O=(2,5,3), D=(.6,-.8,0), horizontal plane at Y=0 → t=6.25, P=(5.75,0,3). x=2.7, step .5 → 2.5. |
| [20 Mesh topology and local origins](20-mesh-topology/README.md) | $T=n-2,\quad \hat n=(u\times v)/\|u\times v\|,\quad P'=C+R(P-C),\quad d=2r\sin(\pi/N)$ | Hexagon → 4 triangles; r=2,N=6 → chord 2. Centered slats: $x_i=(i-(N-1)/2)(w+g)$. |
| [21 Environment maps and reflection vectors](21-environment-maps/README.md) | $R=I-2(I\cdot N)N,\quad \alpha=1-e^{-\lambda\Delta t},\quad C=6f$ | I=(.6,−.8,0), N=(0,1,0) → R=(.6,.8,0). 15 Hz capture → 90 theoretical face renders/s. |
| [23 Project architecture, time and resource ownership](23-project-architecture/README.md) | $\theta+=\omega\Delta t,\quad \alpha=a/h,\quad n=A-R$ | At 2 rad/s and 1/60 s, Δθ=0.0333 rad. With h=1/60 and remainder .00833, α≈.5. Release last lease at n=0. |
| [24 GPU programming and GLSL fundamentals](24-gpu-glsl-fundamentals/README.md) | $c=C/255,\quad p_{clip}=PVMp,\quad s=.5+.5\sin t,\quad p'=p+nd$ | 128/255≈.502; mix(2,10,.25)=4; radius 1.2 + max displacement .4 = safe bound 1.6. |
