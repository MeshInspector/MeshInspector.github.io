/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib JavaScript Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1f12cb35fee291c54b6694e6145549a0",
"__all_8d_8mts.html#a2ea078f8b853bee987795235450739ea",
"__all_8d_8mts.html#a403828adb1a9fe530a13fb1ca7d1b70c",
"__all_8d_8mts.html#a5248b08e02bf0b3180455116d9530c4a",
"__all_8d_8mts.html#a67bfd133d3e5a09585ef7ae4c981ad34",
"__all_8d_8mts.html#a7b0bb3b1936ebcb344caf73d5fb43c03",
"__all_8d_8mts.html#a8d406955544d947ef48f4b3fb1bf22ef",
"__all_8d_8mts.html#a9e9a138d0c02d1ec4e9d2b8a74c90a62",
"__all_8d_8mts.html#ab0f27a69f0b8e996a72bc43cc628e17eacfedceb6d615620b7623f46e2d48a7fc",
"__all_8d_8mts.html#ac78580387d2ee75be026b9d10d328d7a",
"__all_8d_8mts.html#ada6717c6c21089b2501d59cc7175a486",
"__all_8d_8mts.html#aec838f77db4064d0c0b00730c539809a",
"__all_8d_8mts.html#afc7c78df7b5ffa5623e4c75a21b304cc",
"classAABBTreePolyline3.html#a20caec22d35d36485246eb9b84f05fc5",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a96d2a59bfcf6ac3b60224265bed30df2",
"classAlphaShapeStats.html#a8e692a836daf34797c44eb4766fc3b39",
"classBSplineSurface.html#a9f2429884a4f4af0822ee3fa461904c5",
"classBitSet.html#a9ac2230a0fad6ae682e382e57a95c7d8",
"classBox1i64.html#ab2530873a149f9969dc88e5d3b81547a",
"classBox3i.html#af464abf617b6609c0d9505592037d77e",
"classBuffer__MR__NodeId__MR__NodeId.html#a5ad949ecbf6682a7b0b2533b33d07d75",
"classCNCMachineSettings.html#ad800ba79e19e1f4a66d84e66eaded111",
"classChangePointPointSelectionAction.html#aba0010dc19f2596c2bf47675a5d0c0e6",
"classCloseToMeshVolumeParams.html#aee4b661777cf2e4f8e87a55bdf8d7199",
"classConeObject.html#a9b5db60f9889905cdcfd6b5259b79de0",
"classCutMeshParameters.html#aa18544fd4c6ba59a69cf7b6675e15e88",
"classDecimateSettings.html#a8de6ec658c0e9853b4d53e281a52a16b",
"classDistanceMap.html#aef0c7b8f52a09587014a84fdfec6ffe7",
"classDracoSaveOptions.html#ae315d08b438f3722cee219d9d04b88ec",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty.html#a480a9250b411fae3eb94b18adbb71fb1",
"classEdges.html#ae5a3d1c4e083fe02bd9a6c7db87e9dcb",
"classFaceColors.html#af8af5fc302f9ad32fc5f5c13ff91fd83",
"classFastInSphereTesterSoS.html#ac3df872abc1cf3332739730ac553632e",
"classFeatures_1_1MeasureResult__BasicPart.html#a680fb9c5cdf4f5be929bf52f59c3ed68",
"classFillHoleNicelySettings.html#a0e460fead5e1ccd51db10ad83583fadd",
"classFixUndercuts_1_1FixParams.html#aa085163f9275dba3c26e519453a62890",
"classGraphEdgeBitSet.html#a1f77385b136d66e89797af8134262ffa",
"classHeap__float__MR__GraphVertId__std__greater__float.html#a00c7bef470fca309b21927c3712a13e2",
"classImage.html#a2f4070e1d7da09e270c91d0a9b936154",
"classLine2d.html#a5759b8f604dc77637b9757dc3b82b82c",
"classLineSegm3d.html",
"classMatrix2b.html",
"classMatrix4b.html#acb71fe04659082d1dad517102ab8d1fa",
"classMergeVolumePartSettings.html",
"classMeshBuilder_1_1Triangle.html",
"classMeshLoadSettings.html#aba94527ace12b2183c5f7b9ccb185217",
"classMeshOrPointsXf.html#ab270368560447c143460f17fd3d935c6",
"classMeshTopology.html#a0167902237df723468178e4466cbfa76",
"classMinMaxArg__float__MR__VertId.html#a7da214aa3446114251fea1bb782f166b",
"classNesting_1_1Nesting3mfParams.html#a1fc5891adae7cb8bf6b444f5dc5b1f2c",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#a5f76cf31ff0f7b438ff730a9ed00cd21",
"classNodeId.html#a19fa13a0a0d58e14fcc2763e99185ea1",
"classObject.html#a1a5c6672bc771bcf0155cd4992959276",
"classObjectDistanceMap.html#ac63aaa9444f3120aa2693ab230ec31a0",
"classObjectLabel.html#a540bc2814788ffacc95128e62f354fde",
"classObjectLinesHolder.html#a3c9010089b9176a6daf85e90f42413ab",
"classObjectMesh.html#aca99091481899c1d4a11a35126723fff",
"classObjectMeshMergeOptions.html#a40d3b92b441eeac3fb4911030a6a3581",
"classObjectPointsHolder.html#aca4d3db7e9a513558d7cb562bac55586",
"classObjectVoxels.html#ad8c678d43040768cc503cc277784b33b",
"classPartMapping.html#abd58be602d96b7fa0a9f503ab857aa35",
"classPlaneAccumulator.html#a6fdf0a2da6c7016a0250aa9a98cd90c4",
"classPointCloudApproxRelaxParams.html#af075432d7f153035797deb588510e43b",
"classPointObject.html#acbc68720b4b96d7fed5f8bd8cb4a4925",
"classPointsSave_1_1CtmSavePointsOptions.html#afa4c154b21c57bfa21f13d318578ef4c",
"classPolylineToVolumeParams.html#a773fb1f0457f55c1520a2372c0112eff",
"classProjectAttributeParams.html#a05ea48bd7d567256a777254e979a1f25",
"classRadiusMeasurementObject.html#aeec05d10af7a7085fe3c63ea1469718b",
"classResolveMeshDegenSettings.html#a3ec83c76c3008fd35628e95a77e7fe13",
"classSegmPointf.html#a107dd4d0e7155348c4f6d3db03255635",
"classSignedDistanceToMeshResult.html#a5fbfe2f7402bedc3090a33f6c1c7be37",
"classSphereObject.html#a20353d61b80c776c70abae1f430e19b8",
"classSymMatrix2d.html#aab1538b46fb949eead4ef5b5cdd53aba",
"classSymMatrix4d.html#a3ebf7c15ca560cf8d7d91dae99a77a6d",
"classTexturePerFace.html#a08e37d8f52709359613db62b100cb195",
"classTriPointf.html#a96c893ca5b6bf2662ebe0f68bc5a5874",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html#a0a1b4fe345dab93e7f4abaff46217a7a",
"classUndirectedEdgeBitSet.html#a0789ab3778cdb13cfd0955c4ac7270d4",
"classUndirectedEdgeScalars.html#af2e602e47d99a3a02df7f8e4d3dd0bc5",
"classVector2i64.html",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#a70795e0cb7336e91f3122ae64dfc5c6f",
"classVector__MR__Box3f__MR__NodeId.html#a07e2b1ccc774dca16b3b3f71d3334806",
"classVector__MR__EdgeId__MR__VertId.html#a417a8dbad44f4c6393dce06bbd145df6",
"classVector__MR__GraphVertId__MR__GraphVertId.html#a984c89546aded8eadfb3425dbde47f34",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__VertId.html#af5731e8371137d798bbea570b9d6e0f9",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#ab02dd0b6d6039600f3b4d7dee22ae9ad",
"classVector__MR__OneMeshIntersection.html#a0f1a699bdb1acacbc51b39de5815828d",
"classVector__MR__RegionId__MR__RegionId.html#a5bb3568728fe54120e815bff2602bff7",
"classVector__MR__Vector2d__MR__VertId.html#a7aa9215e5e635b5c019910286b4c6be5",
"classVector__MR__Vector__MR__VarEdgeTri.html#a91cdbba3bfa292c25d881a8a68ed3d33",
"classVector__MR__VertId__MR__Id__MR__SurfaceDistanceStartTag.html",
"classVector__char__MR__VertId.html#a576edfe37a2c98f3ebae44e7930dd151",
"classVector__int__MR__FaceId.html#a65a6707c5cfb07d83e949ec51daf847e",
"classVector__int__MR__VertId.html#a5a985f0ed1fe38cfb8cac73da6d7fc24",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#a9ffcac250b8e840701ac6b3cd67b47a8",
"classVert2RegionMap.html#ac1c5c4d083c602bdb60a77a653164c38",
"classVertCoords2.html#acc950f2a22bce525493b2957f98f1ce3",
"classViewportProperty__MR__Matrix3f.html#a0537dd958995fd93405923f0b1542250",
"classVoxelBitSet.html#a042c5883009d324abfd8ca6e8fcb9491",
"classVoxelsLoad_1_1RasterFolderLoadSettings.html#a6814f13494283f10741f6b3fb9b20c48",
"classWeightedVertexd.html",
"classexpected__MR__LoadedObjectT__MR__ObjectMesh__std__string.html#aa5869917dfc271b5998f938a40bcfbce",
"classexpected__MR__VdbVolume__std__string.html",
"classexpected__std__vector__MR__FaceBitSet__std__string.html",
"classphmap_1_1phmap__flat__hash__map__MR__FaceId__MR__FaceId__phmap__Hash__MR__FaceId__phmap__Eqcd1762e4f4fc85da55270bd5198458b8.html#aba2e4c6e20128d3b9ca0dad3fb15ecbb",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal60e0317097ba89aafc599cc625ee3a26.html",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__Mf83a2c048a46f31a8b7b154dcb0d3acc.html#a8fb6b39730433e0b299f1bb7038af84f",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_2298a25ed13a386a646c88a970305c3d.html#aac9cb31f499fdf6ab003bfc1431df02e",
"classstd__array__MR__PreciseVertCoords2__3.html#ababb63d67e174b0707e73877e3f0a976",
"classstd__function__MR__Processing__from__const__MR__PointsProjectionResult__ref__const__MR__Vector3f__ref__MR__Ball3f__ref.html#aa5373a5bd8fb14520ab6cfdd51eca21a",
"classstd__function__float__from__MR__EdgeId.html",
"classstd__function__void__from__MR__VertId.html#aba04f0d3730df2d044e1d43d8eed6d7a",
"classstd__optional__MR__ObjectComparableWithReference__ComparableProperty.html#a128f2d014221926dfcf039831a177563",
"classstd__optional__std__vector__MR__ObjVertId.html",
"classstd__pair__const__MR__PixelId__MR__PixelId.html#a7c6db28f4702ae79af1c35f1cbf69be8",
"classstd__shared__ptr__MR__AngleMeasurementObject.html#ac1bff87023fad129258c4641e8fe9be1",
"classstd__shared__ptr__MR__ChangeMeshPointsAction.html#a5dc483baa4ab53ebeae9f32d2ff98d20",
"classstd__shared__ptr__MR__ChangePointPointSelectionAction.html#af9b307ad4fc81c38845d0652f7584625",
"classstd__shared__ptr__MR__DistanceMap.html#a6fbc4f08336befce69e70208acd490be",
"classstd__shared__ptr__MR__Object.html#a3d4eb205a81a3d6145b5e3745f1d8f2f",
"classstd__shared__ptr__MR__PartialChangeMeshDataAction.html#a8dac4805d12b3133de1572c7aefe4c94",
"classstd__shared__ptr__const__MR__Mesh.html#a33707bf0b3c471fbdd0d4988b821cf84",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#ab23a5310f9311c0158c0a3d02c2d77aa",
"classstd__vector__MR__AffineXf3f.html#a1e3625a5f67522ead7b893d0d56ebeae",
"classstd__vector__MR__CNCMachineSettings__RotationAxisName.html#aff2056acbe3598748843fe16dd93a81e",
"classstd__vector__MR__EdgePointPair.html#afa1a238904b5585a957ba9a01e952252",
"classstd__vector__MR__FeatureObjectSharedProperty.html#a4bf2637c26dd27befb173df87b1bda81",
"classstd__vector__MR__GraphEdgeId__MR__Allocator__MR__GraphEdgeId.html#ad60cb4e9af5e51682476cc4ffe49875b",
"classstd__vector__MR__Image.html#a8c16b5a3cb941d0acf0ab99be85022f2",
"classstd__vector__MR__MeshOrPointsXf__MR__Allocator__MR__MeshOrPointsXf.html#a5b32831811141264cf815f2bf300118a",
"classstd__vector__MR__NodeId__MR__Allocator__MR__NodeId.html#a28027d78638f953d546171b3fe39513e",
"classstd__vector__MR__PlanarTriangulation__IntersectionInfo.html#a9ff52a8f60728a0d87cd93003725cb55",
"classstd__vector__MR__SkyPatch.html#a56057d7b35292074180ee0c1a2739adf",
"classstd__vector__MR__UnorientedTriangle.html#a491362e91227f6318740bd2349acd1bf",
"classstd__vector__MR__Vector3f.html#ac01be80c2f0376aee7e4e384e3ad231c",
"classstd__vector__MR__VertId.html#ad17f3098050a59cb78bfc56cc8bba060",
"classstd__vector__char.html#af7bc4b5ddc06b3bec383be43aefccbcf",
"classstd__vector__int__MR__Allocator__int.html#a6b057c6f9d2188df491f2f0e093a64f3",
"classstd__vector__std__filesystem__path__MR__Allocator__std__filesystem__path.html#aabf874856dc9e57ab0429a1a9949d79c",
"classstd__vector__std__shared__ptr__MR__ObjectDistanceMap.html#aca30137fe47fbbace6c7667f6cb07304",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#a7dd7dcd31afdd83d3e6144c7e8addade",
"classstd__vector__std__vector__MR__Vector3f.html#a698947ea7e60ab7b8fc21b9ac93cee4f",
"globals_func_f.html",
"index_8d_8mts.html#a1dd1b68d82bf91b2cba9d21fe2441093",
"index_8d_8mts.html#a40229c721463555449f9b4b352c70320",
"index_8d_8mts.html#a6241bc1d49095e8751740bfc907f3203",
"index_8d_8mts.html#a85b3edb28c3a487fbb25bb134b702017",
"index_8d_8mts.html#aa7b575db705aedde47af91ab59f22304",
"index_8d_8mts.html#acf00b0ab6782765c1f93f60990c85347",
"index_8d_8mts.html#af4667c07b53c33660f2ae5a96409a73a",
"namespaceLinesLoad.html#ac685a8e37e61f0ff5fe8193c56c67cc8",
"namespaceMeshSave.html#a6e88e9925d8ffb72bac7fc93e9de93eb",
"namespaceVoxelsLoad.html#a6dc8412739d46c8f3a7c2c7e9b2c4520"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';