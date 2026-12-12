import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { createCms } from 'v0-cms';
import { fileURLToPath, URL } from 'node:url';
import path from 'node:path';
import cmsConfig from './v0-cms.config';

const webProjectsModuleId = 'virtual:web-projects';
const resolvedWebProjectsModuleId = `\0${webProjectsModuleId}`;
const musicTracksModuleId = 'virtual:music-tracks';
const resolvedMusicTracksModuleId = `\0${musicTracksModuleId}`;
const videoProjectsModuleId = 'virtual:video-projects';
const resolvedVideoProjectsModuleId = `\0${videoProjectsModuleId}`;
const cms = createCms({ config: cmsConfig });

function webProjectsContent(): Plugin {
  return {
    name: 'web-projects-content',
    resolveId(id) {
      return id === webProjectsModuleId ? resolvedWebProjectsModuleId : undefined;
    },
    async load(id) {
      if (id !== resolvedWebProjectsModuleId) return undefined;
      const entries = await cms.getEntries('webProjects');
      const projects = entries
        .filter((entry) => entry.data.status === 'published')
        .map((entry) => ({ ...entry.data, slug: entry.slug, body: entry.body }));
      return `export default ${JSON.stringify(projects)};`;
    },
    configureServer(server) {
      server.watcher.add(path.resolve('.v0-cms/webProjects'));
    },
    handleHotUpdate({ file, server }) {
      if (!file.includes(`${path.sep}.v0-cms${path.sep}webProjects${path.sep}`)) return;
      const virtualModule = server.moduleGraph.getModuleById(resolvedWebProjectsModuleId);
      if (virtualModule) {
        server.moduleGraph.invalidateModule(virtualModule);
        return [virtualModule];
      }
    },
  };
}

function musicTracksContent(): Plugin {
  return {
    name: 'music-tracks-content',
    resolveId(id) {
      return id === musicTracksModuleId ? resolvedMusicTracksModuleId : undefined;
    },
    async load(id) {
      if (id !== resolvedMusicTracksModuleId) return undefined;
      const entries = await cms.getEntries('musicTracks');
      const tracks = entries
        .filter((entry) => entry.data.status === 'published' && Boolean(entry.data.audioPath))
        .map((entry) => ({ ...entry.data, slug: entry.slug, body: entry.body }));
      return `export default ${JSON.stringify(tracks)};`;
    },
    configureServer(server) {
      server.watcher.add(path.resolve('.v0-cms/musicTracks'));
    },
    handleHotUpdate({ file, server }) {
      if (!file.includes(`${path.sep}.v0-cms${path.sep}musicTracks${path.sep}`)) return;
      const virtualModule = server.moduleGraph.getModuleById(resolvedMusicTracksModuleId);
      if (virtualModule) {
        server.moduleGraph.invalidateModule(virtualModule);
        return [virtualModule];
      }
    },
  };
}

function visualAdsContent(): Plugin {
  const moduleId = 'virtual:visual-ads';
  const resolvedModuleId = `\0${moduleId}`;

  return {
    name: 'visual-ads-content',
    resolveId(id) {
      return id === moduleId ? resolvedModuleId : undefined;
    },
    async load(id) {
      if (id !== resolvedModuleId) return undefined;
      const entries = await cms.getEntries('visualAds');
      const ads = entries
        .filter((entry) => entry.data.status === 'published')
        .map((entry) => ({ ...entry.data, slug: entry.slug, body: entry.body }));
      return `export default ${JSON.stringify(ads)};`;
    },
    configureServer(server) {
      server.watcher.add(path.resolve('.v0-cms/visualAds'));
    },
    handleHotUpdate({ file, server }) {
      if (!file.includes(`${path.sep}.v0-cms${path.sep}visualAds${path.sep}`)) return;
      const virtualModule = server.moduleGraph.getModuleById(resolvedModuleId);
      if (virtualModule) {
        server.moduleGraph.invalidateModule(virtualModule);
        return [virtualModule];
      }
    },
  };
}

function videoProjectsContent(): Plugin {
  return {
    name: 'video-projects-content',
    resolveId(id) {
      return id === videoProjectsModuleId ? resolvedVideoProjectsModuleId : undefined;
    },
    async load(id) {
      if (id !== resolvedVideoProjectsModuleId) return undefined;
      const entries = await cms.getEntries('videoProjects');
      const projects = entries
        .filter((entry) => entry.data.status === 'published')
        .map((entry) => ({ ...entry.data, slug: entry.slug, body: entry.body }));
      return `export default ${JSON.stringify(projects)};`;
    },
    configureServer(server) {
      server.watcher.add(path.resolve('.v0-cms/videoProjects'));
    },
    handleHotUpdate({ file, server }) {
      if (!file.includes(`${path.sep}.v0-cms${path.sep}videoProjects${path.sep}`)) return;
      const virtualModule = server.moduleGraph.getModuleById(resolvedVideoProjectsModuleId);
      if (virtualModule) {
        server.moduleGraph.invalidateModule(virtualModule);
        return [virtualModule];
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), webProjectsContent(), musicTracksContent(), visualAdsContent(), videoProjectsContent()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
