render(`${hero("Our services","Book one service or ask us to combine several.","pokhara")}<section class="wrap"><div class="grid five">${SERVICES.map(serviceCard).join("")}</div></section>${cta()}`);
