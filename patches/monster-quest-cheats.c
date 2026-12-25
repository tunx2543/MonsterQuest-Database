#include "global.h"
#include "pokemon.h"
#include "random.h"
#include "constants/pokemon.h"

// Browser cheat bridge. Return values match MON_GIVEN_TO_PARTY / PC / CANT_GIVE.
u32 MonsterQuestSpawnPokemon(u16 species, u8 level, u8 shiny)
{
    struct Pokemon mon;
    u32 personality;
    u32 otId;
    u8 result;

    if (species == SPECIES_NONE || species >= NUM_SPECIES)
        return 3;
    if (level == 0 || level > MAX_LEVEL)
        return 4;

    if (shiny)
    {
        otId = (u32)gSaveBlock2Ptr->playerTrainerId[0]
             | ((u32)gSaveBlock2Ptr->playerTrainerId[1] << 8)
             | ((u32)gSaveBlock2Ptr->playerTrainerId[2] << 16)
             | ((u32)gSaveBlock2Ptr->playerTrainerId[3] << 24);
        do
        {
            personality = Random32();
        } while (!IsShinyOtIdPersonality(otId, personality));
        CreateMon(&mon, species, level, USE_RANDOM_IVS, TRUE, personality, OT_ID_PLAYER_ID, 0);
    }
    else
    {
        CreateMon(&mon, species, level, USE_RANDOM_IVS, FALSE, 0, OT_ID_PLAYER_ID, 0);
    }

    result = GiveMonToPlayer(&mon);
    return result;
}
