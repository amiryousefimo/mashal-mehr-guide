import type { Api } from '../../contract/api';
import type { Post } from '../../contract/types';
import { delay, fail, getDb, nextId, write } from '../db';
import { actor, actorId } from './ctx';
import { newRequest } from './requests';

export const communityApi: Api['community'] = {
  async groups() {
    await delay(170);
    return getDb().groups;
  },

  async group(id) {
    await delay(180);
    const db = getDb();
    const group = db.groups.find((g) => g.id === id);
    if (!group) fail('گروه پیدا نشد.');
    const posts = db.posts
      .filter((p) => p.groupId === id)
      .sort((a, b) => b.date.localeCompare(a.date));
    return { group, posts };
  },

  async post(groupId, text) {
    await delay(360);
    if (text.trim().length < 3) fail('متن پست خیلی کوتاه است.');
    return write((db) => {
      const group = db.groups.find((g) => g.id === groupId);
      if (!group) fail('گروه پیدا نشد.');
      const post: Post = {
        id: nextId('po'),
        groupId,
        author: actor().fullName,
        date: new Date().toISOString(),
        text: text.trim(),
        likes: 0,
      };
      db.posts.push(post);
      group.members += 0;
      return post;
    });
  },

  async like(postId) {
    await delay(120);
    return write((db) => {
      const post = db.posts.find((p) => p.id === postId);
      if (!post) fail('پست پیدا نشد.');
      post.likes += 1;
      return post;
    });
  },

  async events() {
    await delay(160);
    return getDb().events;
  },

  async joinEvent(id) {
    await delay(300);
    return write((db) => {
      const event = db.events.find((e) => e.id === id);
      if (!event) fail('رویداد پیدا نشد.');
      if (event.joined) fail('شما قبلاً در این رویداد ثبت‌نام کرده‌اید.');
      if (event.registered >= event.capacity) fail('ظرفیت این رویداد تکمیل شده است.');
      event.joined = true;
      event.registered += 1;
      return event;
    });
  },

  async stories() {
    await delay(150);
    return getDb().stories;
  },

  async addStory(input) {
    await delay(340);
    return write((db) => {
      const story = {
        id: nextId('vs'),
        author: actor().fullName,
        title: input.title,
        year: input.year,
        body: input.body,
        image: 'memory',
      };
      db.stories.push(story);
      return story;
    });
  },

  async courses() {
    await delay(180);
    return getDb().courses;
  },

  async progressCourse(id, pct) {
    await delay(220);
    return write((db) => {
      const course = db.courses.find((c) => c.id === id);
      if (!course) fail('دوره پیدا نشد.');
      course.progress = Math.max(0, Math.min(100, Math.round(pct)));
      return course;
    });
  },

  async mentors() {
    await delay(150);
    return getDb().mentors;
  },

  async bookMentor(id) {
    await delay(340);
    const mentor = getDb().mentors.find((m) => m.id === id);
    if (!mentor) fail('منتور پیدا نشد.');
    return write((db) => {
      const request = newRequest(
        'mentoring',
        `جلسه منتورینگ با ${mentor.name}`,
        ['ثبت درخواست', 'هماهنگی زمان جلسه', 'برگزاری جلسه'],
        actorId(),
      );
      db.requests.push(request);
      return request;
    });
  },

  async jobs() {
    await delay(140);
    return getDb().jobs;
  },

  async news() {
    await delay(160);
    return getDb()
      .news.slice()
      .sort((a, b) => b.date.localeCompare(a.date));
  },
};
