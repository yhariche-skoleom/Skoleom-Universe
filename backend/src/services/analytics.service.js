const store = require('../data/store');

const trackEvent = async (event) => {
  const enriched = {
    ...event,
    timestamp: event.timestamp || new Date(),
  };
  store.analyticsEvents.push(enriched);
  return enriched;
};

const dashboard = async () => {
  const events = store.analyticsEvents;
  const orders = Array.from(store.orders.values());

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const byType = events.reduce((acc, e) => {
    acc[e.type] = (acc[e.type] || 0) + 1;
    return acc;
  }, {});

  // top products by orders
  const productSales = {};
  for (const order of orders) {
    for (const item of order.items) {
      productSales[item.productId] = (productSales[item.productId] || 0) + item.quantity;
    }
  }
  const topProducts = Object.entries(productSales)
    .map(([productId, qty]) => ({
      product: store.products.get(productId),
      quantitySold: qty,
    }))
    .filter((x) => x.product)
    .sort((a, b) => b.quantitySold - a.quantitySold)
    .slice(0, 10);

  // top content by capsule clicks
  const contentClicks = {};
  for (const e of events) {
    if (e.type === 'capsule_click' && e.contentId) {
      contentClicks[e.contentId] = (contentClicks[e.contentId] || 0) + 1;
    }
  }
  const topContent = Object.entries(contentClicks)
    .map(([contentId, clicks]) => ({
      content: store.contents.get(contentId),
      clicks,
    }))
    .filter((x) => x.content)
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 10);

  return {
    summary: {
      totalUsers: store.users.size,
      totalProducts: store.products.size,
      totalContent: store.contents.size,
      totalCapsules: store.capsules.size,
      totalOrders: orders.length,
      totalRevenue: Number(revenue.toFixed(2)),
      currency: 'EUR',
    },
    eventsByType: byType,
    topProducts,
    topContent,
    recentEvents: events.slice(-20).reverse(),
  };
};

module.exports = { trackEvent, dashboard };
