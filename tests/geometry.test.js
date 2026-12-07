import {test} from 'node:test';
import assert from 'node:assert/strict';
import {generate,serialize,validSamples} from '../geometry.js';
const samples=[[0,0,0,255,0,0],[1,1,1,0,255,255],[.5,.5,.5,100,100,100]];
test('all structures produce finite geometry and preserve source colors',()=>{for(const mode of ['ribbon','tunnel','terrain']){const p=generate(samples,{mode,span:100,relief:30,fragment:0,palette:'source'});assert.equal(p.length,3);assert.ok(p.flat().every(Number.isFinite));assert.deepEqual(p[0].slice(3),[255,0,0]);}});
test('PLY header count and RGB agree with its data',()=>{const p=generate(samples,{mode:'ribbon',span:100,relief:0,fragment:0,palette:'source'});const out=serialize(p,'ply');assert.match(out,/element vertex 3\n/);const rows=out.split('end_header\n')[1].trim().split('\n');assert.equal(rows.length,3);assert.deepEqual(rows[0].split(' ').slice(3),['255','0','0']);assert.equal(serialize(p,'xyz').trim().split('\n')[0].split(' ').length,3);assert.match(serialize(p,'obj'),/\nv /);});
test('study validation rejects corrupt coordinates and colors',()=>{assert.ok(validSamples(samples));assert.ok(!validSamples([]));assert.ok(!validSamples([[0,0,Infinity,1,2,3]]));assert.ok(!validSamples([[0,0,0,256,0,0]]));});
test('fragmentation is reproducible and cannot add points',()=>{const o={mode:'ribbon',span:80,relief:20,fragment:50,palette:'ember'};const a=generate(samples,o);assert.deepEqual(a,generate(samples,o));assert.ok(a.length<=samples.length);assert.ok(a.every(p=>p[3]===255));});
