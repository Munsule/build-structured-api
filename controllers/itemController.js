const items = [];

exports.getItems = (req, res) => {
  res.json({ data: items });
};

exports.createItem = (req, res) => {
  const item = {
    id: items.length + 1,
    ...req.body,
  };

  items.push(item);
  res.status(201).json({ data: item });
};
