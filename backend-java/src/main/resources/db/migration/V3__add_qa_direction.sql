INSERT INTO directions (id, slug, title, description, color, sort_order)
VALUES (
    '11111111-1111-4111-8111-111111110004',
    'qa',
    'QA',
    'Manual, API, automation',
    'purple',
    4
)
ON CONFLICT (slug) DO NOTHING;
