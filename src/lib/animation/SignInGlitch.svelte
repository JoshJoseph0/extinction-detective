<script>
    const lines = [
        { y: 22.22, width: 18.75, color: "#056344", delay: 0, jump: 12 },
        { y: 33.33, width: 31.25, color: "#F9A638", delay: 70, jump: -10 },
        { y: 44.44, width: 37.5, color: "#308F97", delay: 120, jump: 15 },
        { y: 55.56, width: 21.875, color: "#80204F", delay: 50, jump: -18 },
        { y: 66.67, width: 28.125, color: "#91BF44", delay: 180, jump: -7 },
        { y: 77.78, width: 25, color: "#BE1E38", delay: 240, jump: -20 }
    ];
</script>

<div class="boot-lines" aria-hidden="true">
    {#each lines as line}
        <div
            class="stripe"
            style="
                --y: {line.y}%;
                --w: {line.width}%;
                --c: {line.color};
                --d: {line.delay}ms;
                --jump: {line.jump}vw;
            "
        ></div>
    {/each}
</div>

<style>
    .boot-lines {
        position: fixed;
        inset: 0;
        z-index: -1;
        overflow: hidden;
        pointer-events: none;
    }

    .stripe {
        position: absolute;
        right: 0;
        top: var(--y);
        width: var(--w);
        height: 5.56%;
        background: var(--c);
        border-radius: 100px 0 0 100px;
        transform-origin: right center;
        animation: boot 2.15s steps(1, end) both;
        animation-delay: var(--d);
    }

    .stripe::after {
        content: "";
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(
            0deg,
            transparent 0px,
            transparent 3px,
            #101214 3px,
            #101214 5px
        );
        animation: static 2.5s steps(1, end) both;
    }

    @keyframes boot {
        0% {
            opacity: 0;
            transform: translateX(100%);
        }

        9% {
            opacity: 0.8;
            transform: translateY(var(--jump)) scaleX(0.2);
            border-radius: 0;
        }

        19% {
            transform: translateY(-9vw) scaleX(1.6);
            opacity: 0.6;
        }

        32% {
            transform: translateY(5vw) scaleX(0.45);
            clip-path: polygon(
                0 0,
                100% 0,
                100% 100%,
                28% 100%,
                28% 60%,
                0 60%
            );
        }

        43% {
            transform: translateY(var(--jump)) scaleX(1.3);
            clip-path: none;
            opacity: 1;
        }

        56% {
            transform: translateY(0) scaleX(0.75);
            border-radius: 0;
        }

        70% {
            transform: translateY(1.5vw) scaleX(1.05);
            border-radius: 0;
        }

        83% {
            transform: translateY(0) scaleX(0.98);
            border-radius: 100px 0 0 100px;
        }

        100% {
            transform: none;
            opacity: 1;
        }
    }

    @keyframes static {
        0%,
        45% {
            opacity: 0.6;
        }

        60% {
            opacity: 0.3;
        }

        85%,
        100% {
            opacity: 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .stripe,
        .stripe::after {
            animation: none;
        }

        .stripe::after {
            opacity: 0;
        }
    }
</style>
