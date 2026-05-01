'use client';

import { useMemo, useState } from 'react';
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Card,
  Container,
  Group,
  Menu,
  rem,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
  Tooltip,
} from '@mantine/core';

type Aspect =
  | 'Aggression'
  | 'Command'
  | 'Cunning'
  | 'Heroism'
  | 'Vigilance'
  | 'Villainy';

type Format = 'Premier' | 'Twin Suns' | 'Draft' | 'Sealed';

type Deck = {
  id: string;
  name: string;
  leader: string;
  base: string;
  aspects: Aspect[];
  format: Format;
  cardCount: number;
  winRate: number;
  updatedAt: string;
  favorite: boolean;
};

const aspectColors: Record<Aspect, string> = {
  Aggression: 'red',
  Command: 'green',
  Cunning: 'yellow',
  Heroism: 'blue',
  Vigilance: 'indigo',
  Villainy: 'dark',
};

const sampleDecks: Deck[] = [
  {
    id: '1',
    name: 'Green Squadron Pilots',
    leader: 'Luke Skywalker, Faithful Friend',
    base: 'Echo Base',
    aspects: ['Heroism', 'Vigilance'],
    format: 'Premier',
    cardCount: 50,
    winRate: 67,
    updatedAt: '2026-04-28',
    favorite: true,
  },
  {
    id: '2',
    name: 'Boba Fett Bounty Rush',
    leader: 'Boba Fett, Daimyo',
    base: 'Tarkintown',
    aspects: ['Villainy', 'Cunning'],
    format: 'Premier',
    cardCount: 50,
    winRate: 58,
    updatedAt: '2026-04-22',
    favorite: false,
  },
  {
    id: '3',
    name: 'Vader Command Control',
    leader: 'Darth Vader, Dark Lord of the Sith',
    base: 'Death Star Stronghold',
    aspects: ['Villainy', 'Command'],
    format: 'Premier',
    cardCount: 52,
    winRate: 71,
    updatedAt: '2026-04-30',
    favorite: true,
  },
  {
    id: '4',
    name: 'Rebel Aggro Sweep',
    leader: 'Hera Syndulla, Spectre Two',
    base: "Chopper's Workshop",
    aspects: ['Heroism', 'Aggression'],
    format: 'Twin Suns',
    cardCount: 50,
    winRate: 54,
    updatedAt: '2026-04-15',
    favorite: false,
  },
  {
    id: '5',
    name: 'Sealed Pool — Spark of Rebellion',
    leader: 'IG-88, Ruthless Bounty Hunter',
    base: 'Jedha City',
    aspects: ['Cunning', 'Aggression'],
    format: 'Sealed',
    cardCount: 40,
    winRate: 50,
    updatedAt: '2026-04-10',
    favorite: false,
  },
  {
    id: '6',
    name: 'Yoda Mill Mid',
    leader: 'Yoda, Old Master',
    base: 'Dagobah Swamp',
    aspects: ['Heroism', 'Command'],
    format: 'Premier',
    cardCount: 50,
    winRate: 62,
    updatedAt: '2026-04-25',
    favorite: false,
  },
];

const formatFilters: Array<Format | 'All'> = [
  'All',
  'Premier',
  'Twin Suns',
  'Draft',
  'Sealed',
];

export default function Decks() {
  const [decks, setDecks] = useState<Deck[]>(sampleDecks);
  const [query, setQuery] = useState('');
  const [format, setFormat] = useState<Format | 'All'>('All');

  const filteredDecks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return decks.filter((deck) => {
      const matchesQuery =
        !q ||
        deck.name.toLowerCase().includes(q) ||
        deck.leader.toLowerCase().includes(q) ||
        deck.base.toLowerCase().includes(q);
      const matchesFormat = format === 'All' || deck.format === format;
      return matchesQuery && matchesFormat;
    });
  }, [decks, query, format]);

  const toggleFavorite = (id: string) => {
    setDecks((prev) =>
      prev.map((deck) =>
        deck.id === id ? { ...deck, favorite: !deck.favorite } : deck,
      ),
    );
  };

  const deleteDeck = (id: string) => {
    setDecks((prev) => prev.filter((deck) => deck.id !== id));
  };

  return (
    <Container size="xl" py="xl">
      <Stack gap="xl">
        <Group justify="space-between" align="flex-end" wrap="wrap">
          <Stack gap={4}>
            <Title order={1}>My Decks</Title>
            <Text c="dimmed" size="sm">
              {filteredDecks.length} of {decks.length} decks
            </Text>
          </Stack>
          <Group gap="sm">
            <Button variant="default" radius="xl">
              Import
            </Button>
            <Button
              radius="xl"
              style={{ background: '#8d1cce', color: '#fff', fontWeight: 600 }}
            >
              + New Deck
            </Button>
          </Group>
        </Group>

        <Group justify="space-between" wrap="wrap" gap="md">
          <TextInput
            placeholder="Search decks, leaders, or bases…"
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
            radius="xl"
            style={{ flex: 1, minWidth: rem(260) }}
          />
          <SegmentedControl
            value={format}
            onChange={(v) => setFormat(v as Format | 'All')}
            data={formatFilters}
            radius="xl"
          />
        </Group>

        {filteredDecks.length === 0 ? (
          <Card withBorder radius="lg" p="xl">
            <Stack align="center" gap="xs">
              <Text fw={600}>No decks match your filters</Text>
              <Text c="dimmed" size="sm">
                Try adjusting your search or format selection.
              </Text>
            </Stack>
          </Card>
        ) : (
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
            {filteredDecks.map((deck) => (
              <Card key={deck.id} withBorder radius="lg" padding="lg" shadow="sm">
                <Stack gap="md">
                  <Group justify="space-between" align="flex-start" wrap="nowrap">
                    <Stack gap={2} style={{ minWidth: 0 }}>
                      <Text fw={700} size="lg" lineClamp={1}>
                        {deck.name}
                      </Text>
                      <Text size="sm" c="dimmed" lineClamp={1}>
                        {deck.leader}
                      </Text>
                      <Text size="xs" c="dimmed" lineClamp={1}>
                        Base: {deck.base}
                      </Text>
                    </Stack>
                    <Group gap={4} wrap="nowrap">
                      <Tooltip
                        label={deck.favorite ? 'Unfavorite' : 'Favorite'}
                      >
                        <ActionIcon
                          variant="subtle"
                          color={deck.favorite ? 'yellow' : 'gray'}
                          onClick={() => toggleFavorite(deck.id)}
                          aria-label="Toggle favorite"
                        >
                          {deck.favorite ? '★' : '☆'}
                        </ActionIcon>
                      </Tooltip>
                      <Menu shadow="md" position="bottom-end" withinPortal>
                        <Menu.Target>
                          <ActionIcon variant="subtle" aria-label="Deck menu">
                            ⋯
                          </ActionIcon>
                        </Menu.Target>
                        <Menu.Dropdown>
                          <Menu.Item>Edit</Menu.Item>
                          <Menu.Item>Duplicate</Menu.Item>
                          <Menu.Item>Export</Menu.Item>
                          <Menu.Divider />
                          <Menu.Item
                            color="red"
                            onClick={() => deleteDeck(deck.id)}
                          >
                            Delete
                          </Menu.Item>
                        </Menu.Dropdown>
                      </Menu>
                    </Group>
                  </Group>

                  <Group gap="xs">
                    {deck.aspects.map((aspect) => (
                      <Badge
                        key={aspect}
                        color={aspectColors[aspect]}
                        variant="light"
                        radius="sm"
                      >
                        {aspect}
                      </Badge>
                    ))}
                    <Badge variant="outline" radius="sm">
                      {deck.format}
                    </Badge>
                  </Group>

                  <Group justify="space-between" gap="xs">
                    <Stat label="Cards" value={String(deck.cardCount)} />
                    <Stat label="Win rate" value={`${deck.winRate}%`} />
                    <Stat label="Updated" value={deck.updatedAt} />
                  </Group>

                  <Group gap="sm" grow>
                    <Button variant="default" radius="md">
                      Open
                    </Button>
                    <Button
                      radius="md"
                      style={{ background: '#8d1cce', color: '#fff' }}
                    >
                      Playtest
                    </Button>
                  </Group>
                </Stack>
              </Card>
            ))}
          </SimpleGrid>
        )}
      </Stack>
    </Container>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
        {label}
      </Text>
      <Text size="sm" fw={600}>
        {value}
      </Text>
    </Box>
  );
}
