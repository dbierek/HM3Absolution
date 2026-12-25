// The Peacock plugin of NavKit.HMAAbsolutionkingofchinatown, exported from NavKit.
const { log, LogLevel } = require("@peacockproject/core/loggingInterop")
const {
	getVersionedConfig
} = require("@peacockproject/core/configSwizzleManager")
const { getUserData } = require("@peacockproject/core/databaseHandler")

module.exports = function navKitCampaignPlugin(controller) {
	controller.addMission({
		Data: {
			EnableSaving: true,
			Objectives: [
				{
					Id: "e0b353d7-81d8-4376-aba6-2886e0e5aa45",
					Category: "primary",
					ObjectiveType: "setpiece",
					DisplayAsKillObjective: true,
					ForceShowOnLoadingScreen: true,
					IsHidden: false,
					BriefingName:
						"$($repository 124a795b-f1be-4815-a8c7-033946dd7d89).Name",
					Image: "images/navkit/hma_absolutionkingofchinatown/target_1.jpg",
					HUDTemplate: { display: "Eliminate King" },
					BriefingText: "Eliminate King",
					SuccessEvent: {
						EventName: "Kill",
						EventValues: {
							RepositoryId:
								"124a795b-f1be-4815-a8c7-033946dd7d89"
						}
					}
				}
			],
			GameDifficulties: [
				{ Difficulty: "easy", Bricks: [] },
				{ Difficulty: "normal", Bricks: [] },
				{ Difficulty: "hard", Bricks: [] }
			],
			Bricks: [],
			DevOnlyBricks: [],
			Entrances: ["989030fe-08e7-4ff9-a450-a8f5a56ea196"],
			GameChangers: [],
			GameChangerReferences: []
		},
		Metadata: {
			Id: "e79d557e-50a4-4481-a978-109b35385579",
			IsPublished: true,
			Title: "UI_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN_TITLE",
			Description: "UI_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN_DESC",
			CodeName_Hint: "AbsolutionKingOfChinatown",
			ScenePath:
				"assembly:/_pro/scenes/navkit/absolutionkingofchinatown/scene_absolutionkingofchinatown.entity",
			TileImage:
				"images/navkit/hma_absolutionkingofchinatown/tile.jpg",
			Location: "LOCATION_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN",
			LastUpdate: "2026-01-01T00:00:00.000Z",
			CreationTimestamp: "2026-01-01T00:00:00.000Z",
			CreatorUserId: "fadb923c-e6bb-4283-a537-eb4d1150262e",
			Type: "mission",
			Release: "3.0.0",
			Entitlements: ["H2_LEGACY_EXPANSION"]
		},
		UserData: {},
		SMF: {}
	})
	controller.configManager.configs["Entrances"][
		"assembly:/_pro/scenes/navkit/absolutionkingofchinatown/scene_absolutionkingofchinatown.entity"
	] = ["989030fe-08e7-4ff9-a450-a8f5a56ea196"]
	controller.configManager.configs["AgencyPickups"][
		"assembly:/_pro/scenes/navkit/absolutionkingofchinatown/scene_absolutionkingofchinatown.entity"
	] = []
	const locations = controller.configManager.getVersionedConfig(
		"LocationsData",
		"h3",
		false
	)
	locations.parents[
		"LOCATION_PARENT_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN"
	] = {
		Id: "LOCATION_PARENT_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN",
		DisplayNameLocKey: "",
		GameAsset: "",
		Guid: "70d72948-f157-411a-a7a7-72f7dfeef382",
		Type: "location",
		Subtype: "location",
		RMTPrice: -1,
		GamePrice: -1,
		IsPurchasable: false,
		IsPublished: true,
		IsDroppable: false,
		Capabilities: [],
		Qualities: {},
		Properties: {
			Icon: "images/navkit/hma_absolutionkingofchinatown/tile.jpg",
			LockedIcon:
				"images/navkit/hma_absolutionkingofchinatown/tile.jpg",
			DlcImage:
				"images/navkit/hma_absolutionkingofchinatown/tile.jpg",
			DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
			IsLocked: false,
			UpcomingContent: false,
			UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
			Background:
				"images/navkit/hma_absolutionkingofchinatown/location.jpg",
			Order: 0,
			LimitedLoadout: false,
			NormalLoadoutUnlock: "",
			ProgressionKey:
				"LOCATION_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN",
			Season: 1,
			RequiredResources: [
				"[assembly:/_pro/scenes/navkit/absolutionkingofchinatown/scene_absolutionkingofchinatown.entity].entitytemplate"
			],
			Entitlements: []
		}
	}
	locations.children["LOCATION_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN"] = {
		Id: "LOCATION_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN",
		Guid: "ebc8fcf7-49dc-4ac7-ab03-3568296b0329",
		Type: "location",
		Subtype: "sublocation",
		RMTPrice: -1,
		GamePrice: -1,
		IsPurchasable: false,
		IsPublished: true,
		IsDroppable: false,
		Capabilities: [],
		Qualities: {},
		Properties: {
			ParentLocation:
				"LOCATION_PARENT_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN",
			Icon: "images/navkit/hma_absolutionkingofchinatown/tile.jpg",
			LockedIcon:
				"images/navkit/hma_absolutionkingofchinatown/tile.jpg",
			DlcImage:
				"images/navkit/hma_absolutionkingofchinatown/tile.jpg",
			DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
			IsLocked: false,
			UpcomingContent: false,
			UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
			Background:
				"images/navkit/hma_absolutionkingofchinatown/mission.jpg",
			Order: 0,
			LimitedLoadout: false,
			ProgressionKey:
				"LOCATION_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN",
			CreateContractId: "58e9a02a-47ad-48fe-a95c-719cb384af15",
			HideProgression: false,
			RequiredResources: [
				"[assembly:/_pro/scenes/navkit/absolutionkingofchinatown/scene_absolutionkingofchinatown.entity].entitytemplate"
			],
			Entitlements: []
		}
	}
	controller.missionsInLocations[
		"LOCATION_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN"
	] = ["e79d557e-50a4-4481-a978-109b35385579"]
	const userDefault = getVersionedConfig("UserDefault", "h3", false)
	userDefault.Extensions.progression.Locations[
		"LOCATION_PARENT_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN"
	] = { Xp: 0, Level: 1, PreviouslySeenXp: 0 }
	// A profile from before the mod doesn't have the location, without which Peacock doesn't count its challenges.
	controller.hooks.onUserLogin.tap(
		"NavKit.HMAAbsolutionkingofchinatown",
		(gameVersion, userId) => {
			if (gameVersion === "h3") {
				getUserData(
					userId,
					gameVersion
				).Extensions.progression.Locations[
					"LOCATION_PARENT_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN"
				] ??= { Xp: 0, Level: 1, PreviouslySeenXp: 0 }
			}
		}
	)
	controller.hooks.contributeCampaigns.tap(
		"NavKit.HMAAbsolutionkingofchinatown",
		(
			campaigns,
			genSingleMissionFunc,
			genSingleVideoFunc,
			gameVersion
		) => {
			if (gameVersion !== "h3") {
				return
			}
			campaigns.push({
				Type: "",
				BackgroundImage:
					"images/navkit/hma_absolutionkingofchinatown/campaign.jpg",
				Name: "UI_NAVKIT_HMA_ABSOLUTIONKINGOFCHINATOWN_CAMPAIGN",
				Image: "",
				Properties: {
					BackgroundImage:
						"images/navkit/hma_absolutionkingofchinatown/campaign.jpg"
				},
				StoryData: [
					genSingleMissionFunc(
						"e79d557e-50a4-4481-a978-109b35385579",
						gameVersion
					)
				]
			})
		}
	)
	log(
		LogLevel.INFO,
		"Loaded the campaign of NavKit.HMAAbsolutionkingofchinatown."
	)
}
