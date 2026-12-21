import {filterBooks} from './logic.mjs';import assert from 'node:assert/strict';import {test} from 'node:test';
test('Фильтры комбинируются',()=>{assert.equal(filterBooks({query:' СЕРОВ ',genre:'Роман'}).length,2);assert.equal(filterBooks({genre:'Наука',onlyFavorites:true,favorites:[1,2]}).length,1);assert.equal(filterBooks({query:'xyz'}).length,0);});
