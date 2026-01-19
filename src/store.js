export const initialStore = () => {
  return {
    people: [],
    planets: [],
    starships: [],
    single: {},
    favorites: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'load_people':
      return { ...store, people: action.payload };
    case 'load_planets':
      return { ...store, planets: action.payload };
    case 'load_starships':
      return { ...store, starships: action.payload };
    case 'load_single':
      return { ...store, single: action.payload };
    case 'clear_single':
      return { ...store, single: {} };
    case 'add_favorite':
      const exists = store.favorites.find(fav => fav.name === action.payload.name)
      if (exists) {
        return store; 
      }
      return { ...store, favorites: [...store.favorites, action.payload] };
    case 'delete_favorite':
      const newFavorites = store.favorites.filter(fav => fav.name !== action.payload);
      return {
        ...store, favorites: newFavorites
      }
    default:
      throw Error('Unknown action.');
  }
}
